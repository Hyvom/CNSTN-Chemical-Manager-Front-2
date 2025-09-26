import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app/app-routing.module';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([]), // add your routes from AppRoutingModule if needed
    provideHttpClient(),
    importProvidersFrom(FormsModule, ReactiveFormsModule, AppRoutingModule)
  ]
})
  .catch(err => console.error(err));
