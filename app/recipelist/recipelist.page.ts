import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { ActivatedRoute, RouterModule } from '@angular/router'; 
import { addIcons } from 'ionicons';
import { 
  homeOutline, 
  bookOutline, 
  heartOutline, 
  personOutline, 
  notificationsOutline, 
  arrowBackOutline, 
  heart,
  searchOutline,
  closeOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipelist.page.html', 
  styleUrls: ['./recipelist.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class RecipesPage implements OnInit {
  selectedCategory: string = 'All';
  favorites: any[] = [];
  notificationCount: number = 0;

  recipes = [
    { id: 1, name: 'Spaghetti Carbonara', desc: 'Creamy and delicious pasta.', img: 'assets/images/carbonara.png', category: 'Meals' },
    { id: 2, name: 'Chicken Adobo', desc: 'A classic Filipino dish.', img: 'assets/images/chicken-adobo.png', category: 'Meals' },
    { id: 3, name: 'Beef Pares', desc: 'Sweet and savory braised beef stew.', img: 'assets/images/beef pares.png', category: 'Meals' },
    { id: 4, name: 'Pork Sinigang', desc: 'Sour tamarind soup with vegetables.', img: 'assets/images/Sinigang.jpg', category: 'Meals' },
    { id: 5, name: 'Chicken Inasal', desc: 'Grilled chicken marinated in lemongrass.', img: 'assets/images/chicken_inasal_recipe_1200x.jpg', category: 'Meals' },
    { id: 6, name: 'Mango Smoothie', desc: 'Refreshing and sweet blend.', img: 'assets/images/mango-banana-smoothie-17.jpg', category: 'Drinks' },
    { id: 7, name: 'Iced Coffee', desc: 'Creamy cold brewed coffee.', img: 'assets/images/ice coffe.png', category: 'Drinks' },
    { id: 8, name: 'Buko Juice', desc: 'Fresh and hydrating coconut water.', img: 'assets/images/OIP.png', category: 'Drinks' },
    { id: 9, name: 'Lemonade', desc: 'Freshly squeezed citrus drink.', img: 'assets/images/Lemonade-Recipe-3.jpg', category: 'Drinks' },
    { id: 10, name: 'Milk Tea', desc: 'Classic tea with pearls and milk.', img: 'assets/images/milk tea.png', category: 'Drinks' },
    { id: 11, name: 'Chocolate Cake', desc: 'Rich and moist chocolate cake.', img: 'assets/images/chocolate-cake.jpg', category: 'Desserts' },
    { id: 12, name: 'Halo-Halo', desc: 'Filipino shaved ice dessert mix.', img: 'assets/images/9f6efb7a69c2c72d69da80df31bf1a56--halo--filipino-food.jpg', category: 'Desserts' },
    { id: 13, name: 'Leche Flan', desc: 'Creamy custard with caramel syrup.', img: 'assets/images/leche plan.png', category: 'Desserts' },
    { id: 14, name: 'Mango Float', desc: 'Layered graham crackers and mango.', img: 'assets/images/mango float.png', category: 'Desserts' },
    { id: 15, name: 'Ube Halaya', desc: 'Creamy purple yam jam.', img: 'assets/images/Ube-halaya.jpg', category: 'Desserts' }
  ];

  constructor(
    private route: ActivatedRoute,
    public navCtrl: NavController,
    private toastCtrl: ToastController 
  ) {
    addIcons({ 
      'home-outline': homeOutline, 
      'book-outline': bookOutline, 
      'heart-outline': heartOutline, 
      'person-outline': personOutline,
      'notifications-outline': notificationsOutline,
      'arrow-back-outline': arrowBackOutline,
      'heart': heart,
      'search-outline': searchOutline,
      'close-outline': closeOutline
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const cat = params.get('category');
      this.selectedCategory = cat ? cat : 'All';
    });
  }

  ionViewWillEnter() {
    this.loadFavorites();
    this.loadNotificationCount();
  }

  viewRecipe(id: number) {
    this.navCtrl.navigateForward('/details/' + id);
  }

  loadFavorites() {
    const saved = localStorage.getItem('userFavorites');
    this.favorites = saved ? JSON.parse(saved) : [];
  }

  loadNotificationCount() {
    const savedCount = localStorage.getItem('notification_count');
    this.notificationCount = savedCount ? parseInt(savedCount) : 0;
  }

  goToNotifications() {
    this.navCtrl.navigateForward('/notification');
  }

  setCategory(category: string) {
    this.selectedCategory = category;
  }

  get filteredRecipes() {
    return this.selectedCategory === 'All' 
      ? this.recipes 
      : this.recipes.filter(r => r.category === this.selectedCategory);
  }

  async toggleFavorite(event: Event, recipe: any) {
    event.stopPropagation();
    
    // 1. Load current data first to avoid overwriting from other pages
    const saved = localStorage.getItem('userFavorites');
    let currentFavs = saved ? JSON.parse(saved) : [];
    
    const index = currentFavs.findIndex((f: any) => f.id === recipe.id);
    let title = '';
    let actionLabel = '';

    if (index > -1) {
      currentFavs.splice(index, 1);
      title = 'Removed!';
      actionLabel = `removed "${recipe.name}" from`;
    } else {
      currentFavs.push(recipe);
      title = 'Liked!';
      actionLabel = `added "${recipe.name}" to`;
    }

    // 2. Save the merged list back
    this.favorites = currentFavs; 
    localStorage.setItem('userFavorites', JSON.stringify(currentFavs));
    
    this.addNotification(`You ${actionLabel} favorites.`);
    this.showCustomToast(title, `Successfully updated ${recipe.name}.`);
  }

  addNotification(message: string) {
    const newNotif = { 
      id: Date.now(), 
      message: message, 
      date: new Date().toLocaleString(), 
      isRead: false
    };
    const savedNotifs = localStorage.getItem('user_notifications');
    let currentNotifs = savedNotifs ? JSON.parse(savedNotifs) : [];
    currentNotifs.unshift(newNotif);
    localStorage.setItem('user_notifications', JSON.stringify(currentNotifs));
    
    this.notificationCount++;
    localStorage.setItem('notification_count', this.notificationCount.toString());
  }

  async showCustomToast(headerText: string, messageText: string) {
    const toast = await this.toastCtrl.create({
      header: headerText,
      message: messageText,
      duration: 2000,
      position: 'top',
      cssClass: 'custom-toast',
      buttons: [{ side: 'end', icon: 'close-outline', role: 'cancel' }]
    });
    await toast.present();
  }

  isFavorite(id: number): boolean {
    return this.favorites.some(f => f.id === id);
  }

  goBack() {
    this.navCtrl.back();
  }
}