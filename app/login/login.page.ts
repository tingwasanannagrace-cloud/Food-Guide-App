import { Component } from '@angular/core';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { eye, eyeOff, personOutline, lockClosedOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginPage {
  username = ''; 
  password = '';
  passwordType = 'password'; 
  passwordIcon = 'eye-off';

  constructor(
    private toastController: ToastController, 
    private navCtrl: NavController
  ) {
    addIcons({ eye, eyeOff, personOutline, lockClosedOutline });
  }

  togglePassword() {
    this.passwordType = this.passwordType === 'password' ? 'text' : 'password';
    this.passwordIcon = this.passwordIcon === 'eye-off' ? 'eye' : 'eye-off';
  }

  async onLogin() {
    // 1. Kuhaon ang array sa tanang users gikan sa localStorage
    const usersJson = localStorage.getItem('all_users');
    const users = usersJson ? JSON.parse(usersJson) : [];

    // 2. Pangitaon ang user nga match sa username ug password
    const foundUser = users.find((u: any) => 
      u.username.toLowerCase() === this.username.toLowerCase() && u.password === this.password
    );

    if (foundUser) {
      // --- KINI NGA PART ANG GI-FIX PARA SA PROFILE SYNC ---
      
      // I-save ang nickname para sa Welcome message sa Homepage
      localStorage.setItem('user_nickname', foundUser.nickname);
      
      // I-save ang username para makita sa Profile Page
      localStorage.setItem('user_username', foundUser.username);
      
      // I-save ang current email para gamiton sa Information Page (Pang-search sa Array)
      localStorage.setItem('current_user_email', foundUser.username.toLowerCase());
      
      // Markahan nga naka-login na
      localStorage.setItem('isLoggedIn', 'true');

      this.navCtrl.navigateForward('/homepage');
      
    } else if (this.username === 'admin' && this.password === '12345') {
      // Logic para sa Admin
      localStorage.setItem('user_nickname', 'Admin');
      localStorage.setItem('user_username', 'admin@system');
      localStorage.setItem('current_user_email', 'admin@system');
      localStorage.setItem('isLoggedIn', 'true');
      this.navCtrl.navigateForward('/homepage');
      
    } else {
      // Error handling kung sayop ang credentials
      const toast = await this.toastController.create({
        message: 'Invalid Username or Password!',
        duration: 2000, 
        color: 'danger', 
        position: 'top'
      });
      await toast.present();
    }
  }

  goToSignUp() { 
    this.navCtrl.navigateForward('/signup'); 
  }
  
  goToForgot() { 
    this.navCtrl.navigateForward('/forgot'); 
  }
}