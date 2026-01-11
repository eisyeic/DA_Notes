import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), importProvidersFrom(provideFirebaseApp(() => initializeApp({
    "projectId":"danotes-65897",
    "appId":"1:593467023342:web:a66fb7ee732cbc548ef8ff",
    "storageBucket":"danotes-65897.firebasestorage.app",
    "apiKey":"AIzaSyDiJ9GbdVxHRcf5q3e6msj6wKZnlyZPwAA",
    "authDomain":"danotes-65897.firebaseapp.com",
    "messagingSenderId":"593467023342",
    "measurementId":"G-HVT7SHZQ6D"
  }))), importProvidersFrom(provideFirestore(() => getFirestore()))]
};