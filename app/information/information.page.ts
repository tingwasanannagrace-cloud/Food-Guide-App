import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { arrowBackOutline, personOutline, atOutline, lockClosedOutline } from 'ionicons/icons';

@Component({
  selector: 'app-information',
  templateUrl: './information.page.html',
  styleUrls: ['./information.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class InformationPage implements OnInit {
  // Atong tagoan ang karaan nga email para pang-search sa array
  currentEmail: string = '';

  nickname: string = '';
  username: string = '';
  password: string = '';
  
  passwordType: string = 'password';
  toggleText: string = 'Show';

  constructor(
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {
    addIcons({ arrowBackOutline, personOutline, atOutline, lockClosedOutline });
  }

  ngOnInit() {
    // 1. Kuhaon nato ang email sa user nga naka-login karon
    this.currentEmail = localStorage.getItem('current_user_email') || '';

    // 2. Load data gikan sa all_users array para maseguro nga saktong user ang nakuha
    const usersJson = localStorage.getItem('all_users');
    if (usersJson) {
      const users = JSON.parse(usersJson);
      const foundUser = users.find((u: any) => u.username.toLowerCase() === this.currentEmail.toLowerCase());
      
      if (foundUser) {
        this.nickname = foundUser.nickname;
        this.username = foundUser.username;
        this.password = foundUser.password;
      }
    }
  }

  togglePasswordVisibility() {
    if (this.passwordType === 'password') {
      this.passwordType = 'text';
      this.toggleText = 'Hide';
    } else {
      this.passwordType = 'password';
      this.toggleText = 'Show';
    }
  }

  async saveInfo() {
    // 1. Kuhaon ang tibuok listahan sa mga users
    const usersJson = localStorage.getItem('all_users');
    let users = usersJson ? JSON.parse(usersJson) : [];

    // 2. Pangitaon ang index sa user nga atong i-update gamit ang currentEmail
    const index = users.findIndex((u: any) => u.username.toLowerCase() === this.currentEmail.toLowerCase());

    if (index !== -1) {
      // 3. I-update ang information sa sulod sa array
      users[index].nickname = this.nickname;
      users[index].username = this.username.toLowerCase();
      users[index].password = this.password;

      // 4. I-save og balik ang tibuok array sa localStorage
      localStorage.setItem('all_users', JSON.stringify(users));

      // 5. I-update ang session keys para sa Profile ug Login logic
      localStorage.setItem('user_nickname', this.nickname);
      localStorage.setItem('user_username', this.username.toLowerCase());
      localStorage.setItem('user_password', this.password);
      localStorage.setItem('current_user_email', this.username.toLowerCase());

      const toast = await this.toastCtrl.create({
        message: 'Changes saved successfully!',
        duration: 2000,
        color: 'success',
        position: 'bottom'
      });
      await toast.present();

      setTimeout(() => {
        this.navCtrl.back();
      }, 500);
    } else {
      console.error("User not found in records.");
    }
  }

  goBack() {
    this.navCtrl.back();
  }
}