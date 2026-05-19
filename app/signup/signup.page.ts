import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { 
  restaurantOutline, personOutline, lockClosedOutline, 
  mailOutline, locationOutline, happyOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class SignupPage {
  nickname = '';
  username = ''; 
  password = '';
  address = '';

  constructor(
    private router: Router,
    private toastController: ToastController
  ) {
    addIcons({ restaurantOutline, personOutline, lockClosedOutline, mailOutline, locationOutline, happyOutline });
  }

  async onSignUp() {
    if (!this.nickname || !this.username || !this.password || !this.address) {
      this.presentToast('Palihug pun-i ang tanang fields.', 'warning');
      return;
    }

    if (!this.username.toLowerCase().endsWith('@gmail.com')) {
      this.presentToast('Ang Username kinahanglan magtapos sa @gmail.com', 'danger');
      return;
    }

    // --- MULTIPLE USER LOGIC START ---
    // 1. Kuhaon ang karaan nga list sa users, kung wala pa, himoong empty array []
    const usersJson = localStorage.getItem('all_users');
    let users = usersJson ? JSON.parse(usersJson) : [];

    // 2. Check kung ang username naa na ba sa listahan
    const exists = users.find((u: any) => u.username.toLowerCase() === this.username.toLowerCase());
    if (exists) {
      this.presentToast('Kini nga username naggamit na sa uban.', 'danger');
      return;
    }

    // 3. Create bag-ong user object
    const newUser = {
      nickname: this.nickname,
      username: this.username.toLowerCase(),
      password: this.password,
      address: this.address
    };

    // 4. I-dugang ang bag-ong user sa listahan ug i-save sa localStorage
    users.push(newUser);
    localStorage.setItem('all_users', JSON.stringify(users));
    
    // I-save gihapon ang current session nickname para sa Homepage
    localStorage.setItem('user_nickname', this.nickname);
    // --- MULTIPLE USER LOGIC END ---

    this.presentToast('Welcome, ' + this.nickname + '! Account Created.', 'success');
    this.router.navigate(['/login']);
  }

  async presentToast(msg: string, color: string) {
    const toast = await this.toastController.create({
      message: msg, duration: 2000, color: color, position: 'top'
    });
    await toast.present();
  }

  goToLogin() { this.router.navigate(['/login']); }
}