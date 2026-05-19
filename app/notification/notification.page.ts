import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  homeOutline, 
  bookOutline, 
  heartOutline, 
  heartDislikeOutline,
  personOutline, 
  notifications, 
  arrowBackOutline, 
  trashOutline,
  informationCircleOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class NotificationsPage implements OnInit {
  notifications: any[] = [];

  constructor(public navCtrl: NavController) {
    addIcons({ 
      'home-outline': homeOutline, 
      'book-outline': bookOutline, 
      'heart-outline': heartOutline, 
      'heart-dislike-outline': heartDislikeOutline,
      'person-outline': personOutline,
      'notifications': notifications,
      'arrow-back-outline': arrowBackOutline,
      'trash-outline': trashOutline,
      'information-circle-outline': informationCircleOutline
    });
  }

  ngOnInit() {
    this.loadAndClearBadge();
  }

  // Mas maayo gamiton ang ionViewWillEnter aron mo-refresh ang listahan
  // kada balik nimo sa ani nga page
  ionViewWillEnter() {
    this.loadAndClearBadge();
  }

  loadAndClearBadge() {
    // 1. I-load ang mga mensahe gikan sa localStorage
    const saved = localStorage.getItem('user_notifications');
    if (saved) {
      // Tungod kay naggamit ta og .unshift() sa PopularPage (pag-add sa notif),
      // ang pinaka-bag-o naa na daan sa index 0 (ibabaw).
      // Dili na kinahanglan i-reverse aron dili mag-balik-balik ang order.
      this.notifications = JSON.parse(saved);
    }
    
    // 2. I-reset ang notification count ngadto sa zero
    localStorage.setItem('notification_count', '0');
  }

  clearAll() {
    // Optional: Butangan og confirmation para dili aksidente mapapas
    if (this.notifications.length > 0) {
      this.notifications = [];
      localStorage.setItem('user_notifications', JSON.stringify([]));
      localStorage.setItem('notification_count', '0');
    }
  }

  goBack() {
    this.navCtrl.back();
  }
}