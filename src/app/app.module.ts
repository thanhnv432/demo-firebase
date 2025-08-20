import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { AngularFireModule } from '@angular/fire';
import { AngularFireAuthModule } from '@angular/fire/auth';
const firebaseConfig = {
  apiKey: "AIzaSyA2QKH_UYQ1RAdxUf00mixVDtUGJnDhJKs",
  authDomain: "fir-firebase-7e66f.firebaseapp.com",
  projectId: "fir-firebase-7e66f",
  storageBucket: "fir-firebase-7e66f.firebasestorage.app",
  messagingSenderId: "470362913173",
  appId: "1:470362913173:web:56ffe4c26ce37ef3fc5e9c"
};
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AngularFireModule.initializeApp(firebaseConfig),
    AngularFireAuthModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
