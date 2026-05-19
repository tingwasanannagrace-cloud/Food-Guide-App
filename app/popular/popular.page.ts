import { Component, OnInit } from '@angular/core';
import { IonicModule, NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  homeOutline, 
  bookOutline, 
  heart, 
  heartOutline, 
  personOutline, 
  notificationsOutline, 
  arrowBackOutline,
  searchOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-popular',
  templateUrl: './popular.page.html',
  styleUrls: ['./popular.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
export class PopularPage implements OnInit {
  selectedCategory: string = 'All';
  notificationCount: number = 0;
  favorites: any[] = [];

  recipes = [
    { id: 101, name: 'Pinakbit', desc: 'mixed vegetables with bagoong.', img: 'assets/images/pinakbet-recipe.jpg', category: 'Meals' },
    { id: 102, name: 'Dinuguan', desc: 'pork blood stew nga savory ug rich ang flavor.', img: 'assets/images/dinuguan.jpg', category: 'Meals' },
    { id: 103, name: 'Beef Kare-Kare', desc: 'Rich peanut sauce stew with oxtail and tripe.', img: 'assets/images/Kare-kare.png', category: 'Meals' },
    { id: 104, name: 'Lechon Kawali', desc: 'Crispy deep-fried pork belly served with liver sauce.', img: 'assets/images/lechon kawali.png', category: 'Meals' },
    { id: 105, name: 'Pork Sisig', desc: 'Chopped grilled pork head and liver with calamansi.', img: 'assets/images/pork sisig.jpg', category: 'Meals' },
    { id: 106, name: 'Kapeng Barako', desc: 'Strong and bold traditional Filipino coffee from Batangas.', img: 'assets/images/kape.png', category: 'Drinks' },
    { id: 107, name: 'Buko Pandan Drink', desc: 'Creamy coconut drink with pandan-flavored jelly.', img: 'assets/images/buko pandan.png', category: 'Drinks' },
    { id: 108, name: 'Sago’t Gulaman', desc: 'Classic Filipino brown sugar and jelly refreshment.', img: 'assets/images/gulaman.jpg', category: 'Drinks' },
    
    // Gi-update kini nga tulo (109, 110, 111)
    { id: 109, name: 'Biko', desc: 'Sweet and sticky Filipino rice cake topped with latik.', img: 'assets/images/Biko.jpg', category: 'Desserts' },
    { id: 110, name: 'Bibingka', desc: 'Baked rice cake with salted egg and cheese topping.', img: 'assets/images/bibingka.jpg', category: 'Desserts' },
    { id: 111, name: 'Suman', desc: 'Glutinous rice cake steamed in banana leaves.', img: 'assets/images/suman.jpg', category: 'Desserts' }
];

  constructor(public navCtrl: NavController, private route: ActivatedRoute) {
    addIcons({ 
      homeOutline, bookOutline, heart, heartOutline, 
      personOutline, notificationsOutline, arrowBackOutline, searchOutline 
    });
  }

  ngOnInit() {
    const categoryParam = this.route.snapshot.paramMap.get('category');
    if (categoryParam) {
      this.selectedCategory = categoryParam;
    }
  }

  ionViewWillEnter() {
    this.loadFavorites();
    this.loadNotificationCount();
  }

  viewRecipe(id: number) {
    this.navCtrl.navigateForward(`/details/${id}`);
  }

  get filteredRecipes() {
    if (this.selectedCategory === 'All') return this.recipes;
    return this.recipes.filter(r => r.category === this.selectedCategory);
  }

  setCategory(cat: string) {
    this.selectedCategory = cat;
  }

  loadFavorites() {
    const saved = localStorage.getItem('userFavorites');
    this.favorites = saved ? JSON.parse(saved) : [];
  }

  isFavorite(id: number) {
    return this.favorites.some(f => f.id === id);
  }

  // FIXED: Karon mo-load na siya sa storage una aron dili mawala ang gikan sa Recipes page
  toggleFavorite(event: Event, recipe: any) {
    event.stopPropagation(); 
    
    const saved = localStorage.getItem('userFavorites');
    let currentFavs = saved ? JSON.parse(saved) : [];

    const idx = currentFavs.findIndex((f: any) => f.id === recipe.id);
    let message = '';

    if (idx > -1) {
      currentFavs.splice(idx, 1);
      message = `You removed "${recipe.name}" from favorites.`;
    } else {
      currentFavs.push(recipe);
      message = `You added "${recipe.name}" to favorites!`;
    }

    this.favorites = currentFavs;
    localStorage.setItem('userFavorites', JSON.stringify(currentFavs));
    this.addNotification(message);
  }

  loadNotificationCount() {
    const count = localStorage.getItem('notification_count');
    this.notificationCount = count ? parseInt(count) : 0;
  }

  addNotification(msg: string) {
    const savedNotifs = localStorage.getItem('user_notifications');
    let allNotifs = savedNotifs ? JSON.parse(savedNotifs) : [];
    
    const newNotif = {
      id: Date.now(),
      message: msg,
      date: new Date().toLocaleString(),
      isRead: false
    };

    allNotifs.unshift(newNotif);
    localStorage.setItem('user_notifications', JSON.stringify(allNotifs));
    
    this.notificationCount++;
    localStorage.setItem('notification_count', this.notificationCount.toString());
  }

  goToNotifications() {
    this.navCtrl.navigateForward('/notification');
  }

  goBack() { 
    this.navCtrl.back(); 
  }
}