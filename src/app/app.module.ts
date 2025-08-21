import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { AngularFireModule } from '@angular/fire';
import { AngularFireAuthModule } from '@angular/fire/auth';
const firebaseConfig = {
  apiKey: "AIzaSyBlXbvfARwTXmLpqMhVEehWCMQpQLE9fXk",
  authDomain: "scontract-4a826.firebaseapp.com",
  projectId: "scontract-4a826",
  storageBucket: "scontract-4a826.firebasestorage.app",
  messagingSenderId: "326237173960",
  appId: "1:326237173960:web:a6d4d543a7fb472053cdfd",
  measurementId: "G-5GYJ2QCCLK"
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
