using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;

namespace Argyon.Backend.App.Shared.Middlewares;

public class GenericMiddleware
{
    private readonly RequestDelegate _next;
    private readonly IConfiguration iConfiguration;

    // script-src needs 'wasm-unsafe-eval' because auth.service.ts derives the KEK client-side via
    // hash-wasm (WebAssembly); without it Argon2id can't run and login/unlock breaks.
    // style-src needs 'unsafe-inline' because Angular's emulated view encapsulation and PrimeNG both
    // inject/mutate inline styles at runtime; a stricter policy would break component styling.
    // The only inline script allowed is the import map Angular writes into index.html with the
    // integrity hashes of the lazy chunks; it is allowed by its own hash (never 'unsafe-inline').
    // {0} is that hash source, computed at startup because it changes with every frontend build.
    private const string ContentSecurityPolicyTemplate =
        "default-src 'self'; " +
        "script-src 'self' 'wasm-unsafe-eval'{0}; " +
        "style-src 'self' 'unsafe-inline'; " +
        "img-src 'self' data:; " +
        "font-src 'self' data:; " +
        "connect-src 'self'; " +
        "object-src 'none'; " +
        "base-uri 'self'; " +
        "form-action 'self'; " +
        "frame-ancestors 'none'";

    private readonly string _contentSecurityPolicy;

    public GenericMiddleware(RequestDelegate next, IConfiguration _iConfiguration, IWebHostEnvironment environment)
    {
        this._contentSecurityPolicy = string.Format(ContentSecurityPolicyTemplate, GetImportMapHashSource(environment));
        this._next = next;
        this.iConfiguration = _iConfiguration;
    }

    public async Task InvokeAsync(HttpContext httpContext)
    {
        var headers = httpContext.Response.Headers;
        headers["X-Content-Type-Options"] = "nosniff";
        headers["X-Frame-Options"] = "DENY";
        headers["Referrer-Policy"] = "strict-origin-when-cross-origin";
        headers["Cross-Origin-Resource-Policy"] = "same-origin";
        headers["Content-Security-Policy"] = _contentSecurityPolicy;

        await _next(httpContext); // Wait for the rest of the API to respond
    }

    // Returns " 'sha256-...'" for the import map in wwwroot/index.html, or an empty string when there
    // is no built frontend (e.g. in development, where the SPA is served by "ng serve").
    private static string GetImportMapHashSource(IWebHostEnvironment environment)
    {
        var indexFile = environment.WebRootFileProvider.GetFileInfo("index.html");
        if (indexFile.Exists == false)
        {
            return string.Empty;
        }

        using var reader = new StreamReader(indexFile.CreateReadStream());
        var match = Regex.Match(reader.ReadToEnd(), "<script type=\"importmap\">(.*?)</script>", RegexOptions.Singleline);
        if (match.Success == false)
        {
            return string.Empty;
        }

        // Browsers normalize line endings before hashing an inline script.
        var content = match.Groups[1].Value.Replace("\r\n", "\n");
        var hash = SHA256.HashData(Encoding.UTF8.GetBytes(content));
        return $" 'sha256-{Convert.ToBase64String(hash)}'";
    }
}
