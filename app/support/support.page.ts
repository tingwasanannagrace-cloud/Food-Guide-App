import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  arrowBackOutline, 
  helpCircleOutline, 
  documentTextOutline, 
  chatbubblesOutline,
  chevronDownOutline,
  restaurantOutline,
  informationCircleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-support',
  templateUrl: './support.page.html',
  styleUrls: ['./support.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class SupportPage {
  constructor(private navCtrl: NavController) {
    addIcons({ 
      arrowBackOutline, 
      helpCircleOutline, 
      documentTextOutline, 
      chatbubblesOutline,
      chevronDownOutline,
      restaurantOutline,
      informationCircleOutline
    });
  }

  goBack() {
    this.navCtrl.back();
  }
}