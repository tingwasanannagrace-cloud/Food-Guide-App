import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, AlertController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { mailOutline, arrowBackOutline, personOutline } from 'ionicons/icons';

@Component({
  selector: 'app-forgot',
  templateUrl: './forgot.page.html',
  styleUrls: ['./forgot.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ForgotPage {
  username: string = '';

  constructor(
    private navCtrl: NavController,
    private alertCtrl: AlertController
  ) {
    addIcons({ mailOutline, arrowBackOutline, personOutline });
  }

  async handleReset() {
    if (!this.username) {
      this.presentAlert('Error', 'Please enter your username.');
      return;
    }

    // 1. Kuhaon ang array sa tanang registered users
    const usersJson = localStorage.getItem('all_users');
    const users = usersJson ? JSON.parse(usersJson) : [];

    // 2. Pangitaon ang specific user gikan sa listahan
    const foundUser = users.find((u: any) => u.username.toLowerCase() === this.username.toLowerCase());

    if (foundUser) {
      const alert = await this.alertCtrl.create({
        header: 'Account Found',
        // I-retrieve ang password sa maong specific user
        message: `Hi ${foundUser.nickname}, your password is: <strong>${foundUser.password}</strong>`,
        cssClass: 'custom-alert', 
        buttons: [{
          text: 'Back to Login',
          handler: () => { this.navCtrl.navigateBack('/login'); }
        }]
      });
      await alert.present();
    } else {
      this.presentAlert('Error', 'Username not found in our records.');
    }
  }

  async presentAlert(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header, message, buttons: ['OK'], cssClass: 'custom-alert'
    });
    await alert.present();
  }

  goBack() { this.navCtrl.back(); }
}