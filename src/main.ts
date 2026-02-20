import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import {  reducer1, userReducer } from './app/store/counter.reducer';


bootstrapApplication(AppComponent, {
  providers:[provideRouter(routes),
    provideStore({
      counter: reducer1,
      user: userReducer
    }),
    // provideStoreDevtools({ maxAge: 25, logOnly: false }),
   

  ]
})
  .catch((err) => console.error(err));
