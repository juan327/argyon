using Microsoft.AspNetCore.Http.Features;
using Microsoft.AspNetCore.Mvc.Filters;

namespace Argyon.Backend.App.Shared.Filters;

// Kestrel's global body limit is small (see Program.cs) so anonymous/JSON endpoints can't be used to
// buffer huge payloads. Only the attachment upload raises it, up to Attachments:MaxUploadSizeMb
// (+1 MB of multipart overhead). Runs as a resource filter, before model binding reads the body.
[AttributeUsage(AttributeTargets.Method)]
public class AttachmentUploadSizeLimitAttribute : Attribute, IResourceFilter
{
    public void OnResourceExecuting(ResourceExecutingContext context)
    {
        var configuration = context.HttpContext.RequestServices.GetRequiredService<IConfiguration>();
        var maxMb = configuration.GetSection("Attachments").GetValue<long?>("MaxUploadSizeMb") ?? 500;
        var feature = context.HttpContext.Features.Get<IHttpMaxRequestBodySizeFeature>();
        if (feature != null && feature.IsReadOnly == false)
        {
            feature.MaxRequestBodySize = (maxMb * 1024 * 1024) + (1024 * 1024);
        }
    }

    public void OnResourceExecuted(ResourceExecutedContext context)
    {
    }
}
