import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  homeOutline, 
  bookOutline, 
  heart, 
  heartOutline, 
  person, 
  trashOutline, 
  arrowBackOutline,
  notificationsOutline,
  personOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class FavoritesPage implements OnInit {
  recipes: any[] = [];
  notificationCount: number = 0;

  constructor(public navCtrl: NavController) {
    addIcons({ 
      homeOutline, 
      bookOutline, 
      heart, 
      heartOutline,
      person,
      personOutline,
      trashOutline,
      arrowBackOutline,
      notificationsOutline
    });
  }

  ngOnInit() {
    this.refreshData();
  }

  ionViewWillEnter() {
    this.refreshData();
  }

  refreshData() {
    this.loadFavorites();
    this.loadNotificationCount();
  }

  loadFavorites() {
    const saved = localStorage.getItem('userFavorites');
    const rawRecipes = saved ? JSON.parse(saved) : [];
    
    // GI-FIX: I-reverse ang array para ang pinaka-ulahi nga gi-add naa sa taas
    this.recipes = rawRecipes.reverse();
    
    console.log('Favorites List (Latest on Top):', this.recipes); 
  }

  loadNotificationCount() {
    const savedCount = localStorage.getItem('notification_count');
    this.notificationCount = savedCount ? parseInt(savedCount) : 0;
  }

  viewRecipe(id: number) {
    this.navCtrl.navigateForward(`/details/${id}`);
  }

  remove(event: Event, item: any) {
    event.stopPropagation(); 
    
    // I-update ang listahan (tangtangon ang napili)
    this.recipes = this.recipes.filter(r => r.id !== item.id);
    
    // I-save balik ang updated listahan. 
    // Atong i-reverse balik sa dili pa i-save aron dili maglibog ang storage order
    const toSave = [...this.recipes].reverse();
    localStorage.setItem('userFavorites', JSON.stringify(toSave));

    const message = `You removed "${item.name}" from favorites.`;
    this.addNotification(message);

    this.notificationCount++;
    localStorage.setItem('notification_count', this.notificationCount.toString());
  }

  addNotification(message: string) {
    const saved = localStorage.getItem('user_notifications');
    let notificationsList = saved ? JSON.parse(saved) : [];

    const newNotif = { 
      id: Date.now(), 
      message: message, 
      date: new Date().toLocaleString(), 
      isRead: false
    };
    
    notificationsList.unshift(newNotif);
    localStorage.setItem('user_notifications', JSON.stringify(notificationsList));
  }

  goBack() {
    this.navCtrl.back();
  }

  goToNotifications() {
    this.navCtrl.navigateForward('/notification');
  }
}