import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  isDevMode,
} from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import { providePrimeNG } from 'primeng/config';
import { AuraPreset } from './shared/theme/aura.preset';
import { MessageService, ConfirmationService } from 'primeng/api';
import { languageInterceptor } from './shared/interceptors/language.interceptor';
import { authInterceptor } from './shared/interceptors/auth.interceptor';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { firstValueFrom } from 'rxjs';
import { getInitialLanguage } from './shared/services/settings.service';
import { primeNgTranslations } from './shared/i18n/primeng-translations';
import { provideServiceWorker } from '@angular/service-worker';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withHashLocation()),
    provideHttpClient(withXhr(), withInterceptors([languageInterceptor, authInterceptor])),
    provideTranslateService({
      fallbackLang: 'en',
      // useHttpBackend bypasses withInterceptors([languageInterceptor]): that interceptor
      // injects SettingsService, which injects TranslateService, which (via the loader)
      // needs HttpClient — routing translation-file loads through the same intercepted
      // HttpClient creates a circular DI dependency (NG0200). Translation JSON files are
      // static assets, not authenticated API calls, so bypassing interceptors is correct too.
      loader: provideTranslateHttpLoader({
        prefix: '/i18n/',
        suffix: '.json',
        useHttpBackend: true,
      }),
    }),
    provideAppInitializer(() => {
      const translate = inject(TranslateService);
      return firstValueFrom(translate.use(getInitialLanguage()));
    }),
    providePrimeNG({
      ripple: true,
      theme: {
        preset: AuraPreset,
        options: {
          prefix: 'p',
          darkModeSelector: 'system',
        },
      },
      translation: primeNgTranslations[getInitialLanguage()],
    }),
    MessageService,
    ConfirmationService,
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};
