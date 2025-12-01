import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig = {
  providers: [
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled', // scrolls to top on navigation
        anchorScrolling: 'enabled'            // scrolls to anchors (#id)
      })
    ),
    provideHttpClient(withFetch())
  ]
};
