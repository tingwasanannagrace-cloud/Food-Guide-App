import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  arrowBackOutline, 
  personOutline, 
  informationCircleOutline, 
  helpCircleOutline, 
  chevronForwardOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.page.html',
  styleUrls: ['./setting.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class SettingsPage implements OnInit {

  constructor(private navCtrl: NavController) {
    // I-register ang mga icons para makita sa UI
    addIcons({ 
      arrowBackOutline, 
      personOutline, 
      informationCircleOutline, 
      helpCircleOutline, 
      chevronForwardOutline 
    });
  }

  ngOnInit() {}

  goBack() {
    this.navCtrl.back();
  }

  // KINI ANG MO-NAVIGATE SA INFORMATION PAGE
  goToInformation() {
    this.navCtrl.navigateForward('/information');
  }

  goToAbout() {
    this.navCtrl.navigateForward('/about');
  }

  goToSupport() {
    this.navCtrl.navigateForward('/support');
  }

  logout() {
    // Limpyohan ang data sa device kon gikinahanglan
    localStorage.clear();
    this.navCtrl.navigateRoot('/login');
  }
}