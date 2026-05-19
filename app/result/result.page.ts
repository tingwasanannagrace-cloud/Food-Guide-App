import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  arrowBackOutline, 
  heartOutline, 
  heart, 
  searchOutline, 
  timeOutline, 
  flameOutline,
  bookOutline,
  chevronForwardOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-result',
  templateUrl: './result.page.html',
  styleUrls: ['./result.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ResultPage implements OnInit {
  searchQuery: string = '';
  filteredRecipes: any[] = [];
  suggestions: any[] = [];
  showSuggestions: boolean = false;
  
  private isSelectionMode: boolean = false;

  // ✅ FULL ORIGINAL DATA (WALA GI-USAB)
  allRecipes = [
    { 
      id: 1, name: 'Spaghetti Carbonara', category: 'Meals', time: '20 mins', img: 'assets/images/carbonara.png',
      info: 'A creamy and savory Italian pasta made with eggs, cheese, and pancetta.',
      ingredients: ['200g Spaghetti', '100g Pancetta', '2 Eggs', '1/2 cup Parmesan cheese'],
      steps: ['Cook pasta.', 'Fry pancetta.', 'Mix eggs and cheese.', 'Combine all and serve.'],
      isFavorite: false 
    },
    { 
      id: 2, name: 'Chicken Adobo', category: 'Meals', time: '45 mins', img: 'assets/images/chicken-adobo.png',
      info: 'The famous Filipino stew marinated in soy sauce, vinegar, and garlic.',
      ingredients: ['1kg Chicken', '1/2 cup Soy Sauce', '1/4 cup Vinegar', 'Garlic', 'Bay leaves'],
      steps: ['Marinate chicken.', 'Simmer until tender.', 'Add vinegar and boil.', 'Serve with rice.'],
      isFavorite: false 
    },
    { 
      id: 3, name: 'Beef Pares', category: 'Meals', time: '1 hour', img: 'assets/images/beef%20pares.png',
      info: 'Sweet and savory braised beef served with garlic fried rice and soup.',
      ingredients: ['Beef Brisket', 'Star Anise', 'Soy Sauce', 'Sugar', 'Ginger'],
      steps: ['Boil beef until soft.', 'Sauté ginger and garlic.', 'Add soy sauce and star anise.', 'Simmer until sauce thickens.'],
      isFavorite: false 
    },
    { 
      id: 4, name: 'Pork Sinigang', category: 'Meals', time: '50 mins', img: 'assets/images/Sinigang.jpg',
      info: 'A sour Filipino soup known for its tamarind-based broth and vegetables.',
      ingredients: ['500g Pork', 'Tamarind Mix', 'Radish', 'Kangkong', 'Tomatoes'],
      steps: ['Boil pork.', 'Add tomatoes and onions.', 'Pour tamarind mix.', 'Add vegetables and simmer.'],
      isFavorite: false 
    },
    { 
      id: 5, name: 'Chicken Inasal', category: 'Meals', time: '40 mins', img: 'assets/images/chicken_inasal_recipe_1200x.jpg',
      info: 'Grilled chicken marinated in a unique blend of lemongrass and calamansi.',
      ingredients: ['Chicken Leg', 'Lemongrass', 'Calamansi', 'Annatto Oil', 'Ginger'],
      steps: ['Marinate chicken.', 'Prepare basting oil.', 'Grill while basting.', 'Serve with spiced vinegar.'],
      isFavorite: false 
    },
    { 
      id: 101, name: 'Pinakbit', category: 'Meals', time: '35 mins', img: 'assets/images/pinakbet-recipe.jpg',
      info: 'A flavorful vegetable stew from the Ilocos region made with bagoong (shrimp paste).',
      ingredients: ['Squash', 'Okra', 'Eggplant', 'String beans', 'Shrimp paste'],
      steps: ['Sauté garlic and onion.', 'Add pork or shrimp.', 'Put in squash and simmer.', 'Add remaining vegetables and cook until tender.'],
      isFavorite: false 
    },
    { 
      id: 102, name: 'Dinuguan', category: 'Meals', time: '50 mins', img: 'assets/images/dinuguan.jpg',
      info: 'A savory pork blood stew known for its rich and spicy sauce.',
      ingredients: ['Pork belly', 'Pig blood', 'Vinegar', 'Green chili', 'Garlic'],
      steps: ['Sear pork belly pieces.', 'Add aromatics and vinegar.', 'Pour in blood while stirring.', 'Simmer until thick and tender.'],
      isFavorite: false 
    },
    { 
      id: 103, name: 'Beef Kare-Kare', category: 'Meals', time: '1.5 hours', img: 'assets/images/Kare-kare.png',
      info: 'A rich peanut sauce stew with oxtail, tripe, and vegetables.',
      ingredients: ['Beef Oxtail', 'Peanut butter', 'Annatto powder', 'Eggplant', 'Bagoong'],
      steps: ['Boil beef until tender.', 'Add peanut butter and annatto.', 'Put in vegetables.', 'Serve with sautéed shrimp paste.'],
      isFavorite: false 
    },
    { 
      id: 104, name: 'Lechon Kawali', category: 'Meals', time: '1 hour', img: 'assets/images/lechon.png', 
      info: 'Deep-fried pork belly that is incredibly crispy and tender.',
      ingredients: ['Pork belly', 'Salt and peppercorns', 'Oil for frying', 'Bay leaves'],
      steps: ['Boil pork with spices.', 'Dry the skin completely.', 'Deep fry until golden brown.', 'Serve with liver sauce.'],
      isFavorite: false 
    },
    { 
      id: 105, name: 'Pork Sisig', category: 'Meals', time: '40 mins', img: 'assets/images/sisig.png',
      info: 'A classic Filipino appetizer made from grilled pork parts seasoned with calamansi.',
      ingredients: ['Pork face/ears', 'Onion', 'Chili', 'Calamansi', 'Chicken liver'],
      steps: ['Grill pork until charred.', 'Chop into small pieces.', 'Sauté with onions and chili.', 'Top with egg and serve sizzling.'],
      isFavorite: false 
    },
    { 
      id: 106, name: 'Kapeng Barako', category: 'Drinks', time: '10 mins', img: 'assets/images/kape.png',
      info: 'A strong and bold traditional Filipino coffee made from Liberica beans grown in Batangas.',
      ingredients: ['2 tbsp Ground Barako Coffee', '2 cups Water', 'Brown Sugar', 'Warm Milk'],
      steps: ['Boil water.', 'Add coffee.', 'Simmer 3-5 mins.', 'Strain and serve.'],
      isFavorite: false 
    },
    { 
      id: 107, name: 'Buko Pandan Drink', category: 'Drinks', time: '10 mins', img: 'assets/images/pandan.jpg',
      info: 'A refreshing coconut-based drink with pandan jelly.',
      ingredients: ['Buko water', 'Cream', 'Pandan jelly', 'Condensed milk'],
      steps: ['Mix buko water and cream.', 'Add condensed milk.', 'Stir in jelly cubes.', 'Serve with ice.'],
      isFavorite: false 
    },
    { 
      id: 108, name: 'Sago’t Gulaman', category: 'Drinks', time: '15 mins', img: 'assets/images/gulaman.jpg',
      info: 'A sweet Filipino beverage with tapioca pearls and gelatin.',
      ingredients: ['Brown sugar syrup', 'Sago (tapioca)', 'Gulaman (gelatin)', 'Water'],
      steps: ['Boil syrup.', 'Prepare sago.', 'Combine with ice.'],
      isFavorite: false 
    },
    { 
      id: 109, name: 'Biko', category: 'Desserts', time: '10 mins', img: 'assets/images/Biko.jpg',
      info: 'Sticky, sweet rice cake cooked in coconut milk and brown sugar.',
      ingredients: ['Glutinous rice', 'Coconut milk', 'Brown sugar'],
      steps: ['Cook rice.', 'Heat coconut milk/sugar.', 'Mix until sticky.', 'Add toppings.'],
      isFavorite: false 
    },
    { 
      id: 110, name: 'Bibingka', category: 'Desserts', time: '40 mins', img: 'assets/images/bibingka.jpg',
      info: 'A traditional Filipino rice cake baked in clay pots.',
      ingredients: ['Rice flour', 'Sugar', 'Coconut milk', 'Eggs', 'Cheese'],
      steps: ['Mix ingredients.', 'Pour in pan.', 'Bake at 180°C.', 'Top with cheese.'],
      isFavorite: false 
    },
    { 
      id: 111, name: 'Suman', category: 'Desserts', time: '1 hour', img: 'assets/images/suman.jpg',
      info: 'Glutinous rice cooked in coconut milk, wrapped in banana leaves.',
      ingredients: ['Glutinous rice', 'Coconut milk', 'Salt', 'Banana leaves'],
      steps: ['Cook rice with milk.', 'Wrap in leaves.', 'Steam for 1 hour.'],
      isFavorite: false 
    },
    { 
      id: 6, name: 'Mango Smoothie', category: 'Drinks', time: '5 mins', img: 'assets/images/mango-banana-smoothie-17.jpg',
      info: 'A refreshing blend of sweet ripe mangoes and milk.',
      ingredients: ['1 Ripe Mango', '1 cup Milk', '2 tbsp Sugar', 'Ice cubes'],
      steps: ['Slice mango.', 'Blend with milk/ice.', 'Serve cold.'],
      isFavorite: false 
    },
    { 
      id: 12, name: 'Halo-Halo', category: 'Desserts', time: '15 mins', img: 'assets/images/9f6efb7a69c2c72d69da80df31bf1a56--halo--filipino-food.jpg',
      info: 'A colorful mix of shaved ice, milk, and various sweet beans.',
      ingredients: ['Shaved Ice', 'Evaporated Milk', 'Leche Flan', 'Ube Halaya'],
      steps: ['Layer fruits.', 'Add ice.', 'Pour milk.', 'Top with flan.'],
      isFavorite: false 
    }
  ];

  constructor(private navCtrl: NavController, private route: ActivatedRoute) {
    addIcons({ 
      arrowBackOutline, 
      heartOutline, 
      heart, 
      searchOutline, 
      timeOutline, 
      flameOutline, 
      'book-outline': bookOutline,
      chevronForwardOutline 
    });
  }

  ngOnInit() {
    this.loadFavoritesFromStorage();
    this.route.queryParams.subscribe(params => {
      this.searchQuery = params['query'] || '';
      if (this.searchQuery) {
        this.executeSearch();
      }
    });
  }

  // ✅ FIX (IMPORTANT)
  ionViewWillEnter() {
    this.loadFavoritesFromStorage();
  }

  loadFavoritesFromStorage() {
    const saved = localStorage.getItem('userFavorites');
    if (saved) {
      const favorites = JSON.parse(saved);
      this.allRecipes.forEach(recipe => {
        recipe.isFavorite = favorites.some((f: any) => f.id === recipe.id);
      });
    }
  }

  onType(event: any) {
    const val = event.target.value;
    this.isSelectionMode = false;

    if (val && val.trim() !== '') {
      this.showSuggestions = true;
      this.suggestions = this.allRecipes.filter(item => 
        item.name.toLowerCase().includes(val.toLowerCase())
      );
    } else {
      this.showSuggestions = false;
      this.suggestions = [];
      this.filteredRecipes = []; 
    }
  }

  executeSearch() {
    if (this.isSelectionMode) {
      this.showSuggestions = false;
      return;
    }

    this.showSuggestions = false;
    const query = this.searchQuery.toLowerCase().trim();
    
    if (query === 'all') {
      this.filteredRecipes = this.allRecipes;
    } else if (query === '') {
      this.filteredRecipes = [];
    } else {
      this.filteredRecipes = this.allRecipes.filter(recipe => 
        recipe.name.toLowerCase().includes(query) || 
        recipe.category.toLowerCase().includes(query)
      );
    }
  }

  selectSuggestion(recipe: any) {
    this.isSelectionMode = true; 
    this.searchQuery = recipe.name; 
    this.showSuggestions = false; 
    this.filteredRecipes = [recipe]; 
    this.goToDetails(recipe.id);
  }

  toggleFavorite(recipe: any, event: Event) {
    event.stopPropagation();
    recipe.isFavorite = !recipe.isFavorite;

    const savedFavs = localStorage.getItem('userFavorites');
    let favoritesList = savedFavs ? JSON.parse(savedFavs) : [];

    if (recipe.isFavorite) {
      favoritesList.push(recipe);
      this.addNotification(`You added "${recipe.name}" to favorites.`);
    } else {
      favoritesList = favoritesList.filter((f: any) => f.id !== recipe.id);
      this.addNotification(`You removed "${recipe.name}" from favorites.`);
    }
    localStorage.setItem('userFavorites', JSON.stringify(favoritesList));

    const currentCount = localStorage.getItem('notification_count');
    let count = currentCount ? parseInt(currentCount) : 0;
    count++;
    localStorage.setItem('notification_count', count.toString());
  }

  addNotification(message: string) {
    const savedNotifs = localStorage.getItem('user_notifications');
    let notificationsList = savedNotifs ? JSON.parse(savedNotifs) : [];

    const newNotif = { 
      id: Date.now(), 
      message: message, 
      date: new Date().toLocaleString(), 
      isRead: false
    };
    
    notificationsList.unshift(newNotif);
    localStorage.setItem('user_notifications', JSON.stringify(notificationsList));
  }

  goToDetails(recipeId: number) {
    this.navCtrl.navigateForward(`/details/${recipeId}`);
  }

  goBack() {
    this.navCtrl.back();
  }
}