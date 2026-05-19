import { Component } from '@angular/core';
import { IonicModule, NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { 
  arrowBackOutline, 
  informationCircle, 
  shieldCheckmark, 
  mail,
  atCircleOutline, // Para sa email
  callOutline      // Para sa phone
} from 'ionicons/icons';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class AboutPage {
  constructor(private navCtrl: NavController) {
    // Kinahanglan i-register diri ang icons para mugawas sila
    addIcons({ 
      'arrow-back-outline': arrowBackOutline, 
      'information-circle': informationCircle, 
      'shield-checkmark': shieldCheckmark, 
      'mail': mail,
      'at-circle-outline': atCircleOutline,
      'call-outline': callOutline
    });
  }

  goBack() {
    this.navCtrl.back();
  }
}