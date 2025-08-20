import { Component, OnInit } from '@angular/core';
import { AuthService } from './auth.service';
import { AngularFireAuth } from '@angular/fire/auth';
import * as firebase from 'firebase/app';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  constructor(private auth: AuthService,

    private afAuth: AngularFireAuth
  ) {}
  ngOnInit(): void {
   this.afAuth.authState.subscribe(user => {
      if (user) {
        console.log('User logged in:', user);
      } else {
        console.log('User not logged in');
      }
    });
  }

  loginWithGoogle() {
    this.auth.loginWithGoogle().then(res => console.log(res));
  }

  loginWithFacebook() {
    this.auth.loginWithFacebook().then(res => console.log(res));
  }

  loginWithApple() {
    this.auth.loginWithApple().then(res => console.log(res));
  }
}
