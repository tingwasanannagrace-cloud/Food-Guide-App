import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  // Listahan sa mga recipes nga gi-save
  private favorites: any[] = [];

  constructor() {}

  // Kuhaon ang tanang paborito para i-display
  getFavorites() {
    return this.favorites;
  }

  // I-save kung wala pa, i-undo kung naa na
  toggleFavorite(recipe: any) {
    const index = this.favorites.findIndex(fav => fav.id === recipe.id);
    if (index > -1) {
      // Kung naa na sa listahan, tangtangon (Undo)
      this.favorites.splice(index, 1);
    } else {
      // Kung wala pa, i-save (Save)
      this.favorites.push(recipe);
    }
  }

  // I-check kung paborito ba ang usa ka recipe ID (para sa heart icon color)
  isFavorite(id: number): boolean {
    return this.favorites.some(fav => fav.id === id);
  }
}