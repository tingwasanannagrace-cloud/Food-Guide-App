import { Component } from '@angular/core';
import { IonicModule, NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { 
  home, 
  bookOutline, 
  heartOutline, 
  personOutline, 
  chevronForwardOutline,
  notificationsOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'homepage.page.html',
  styleUrls: ['homepage.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class HomePage {
  userName: string = 'User';
  searchQuery: string = '';
  notificationCount: number = 0;

  constructor(public navCtrl: NavController) {
    addIcons({ 
      home, 
      'book-outline': bookOutline, 
      'heart-outline': heartOutline, 
      'person-outline': personOutline,
      'chevron-forward-outline': chevronForwardOutline,
      'notifications-outline': notificationsOutline
    });
  }

  ionViewWillEnter() {
    const savedNickname = localStorage.getItem('user_nickname');
    if (savedNickname) {
      this.userName = savedNickname;
    }
    this.loadNotificationCount();
  }

  loadNotificationCount() {
    const count = localStorage.getItem('notification_count');
    this.notificationCount = count ? parseInt(count) : 0;
  }

  // MAO NI ANG DUGANG: Ig tuplok sa search bar, mo-navigate dayon
  goToResultPage() {
    this.navCtrl.navigateForward('/result');
  }

  onSearchChange(event: any) {
    const value = this.searchQuery;
    if (value && value.trim() !== '') {
      this.navCtrl.navigateForward('/result', {
        queryParams: { query: value }
      });
    }
  }

  // WALA GIHILABTAN: Nagpabilin sa imong original paths
  goToPopular(category: string) {
    this.navCtrl.navigateForward(['/popular', { category: category }]);
  }

  goToRecipes(category: string) {
    this.navCtrl.navigateForward(['/recipes', { category: category }]);
  }

  goToFavorites() {
    this.navCtrl.navigateForward('/favorites');
  }

  goToProfile() {
    this.navCtrl.navigateForward('/profile');
  }

  goToNotifications() {
    this.navCtrl.navigateForward('/notification');
  }
}