import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { addIcons } from 'ionicons';
import { arrowBackOutline, heart, heartOutline, timeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class DetailsPage implements OnInit {
  recipe: any;
  isFav: boolean = false;

  allRecipes = [
    // --- MEALS ---
    { 
      id: 1, name: 'Spaghetti Carbonara', category: 'Meals', time: '20 mins', img: 'assets/images/carbonara.png',
      info: 'A rich and creamy Italian pasta dish that relies on the heat from the pasta to cook the raw eggs into a silky sauce. It features the salty punch of cheese and crispy pancetta for a perfect balance of flavors.',
      origin: 'Origin: Rome, Italy',
      ingredients: ['200g Spaghetti', '100g Pancetta', '2 Large Eggs', '1/2 cup Pecorino or Parmesan cheese', 'Black pepper'],
      steps: [
        'Boil a large pot of salted water and cook the spaghetti until al dente.',
        'While the pasta cooks, sauté the pancetta in a pan until it becomes crispy and golden.',
        'In a small bowl, whisk the eggs and mix in the grated cheese and plenty of black pepper.',
        'Drain the pasta, reserving a little pasta water, and toss it into the pan with the pancetta.',
        'Remove from heat and quickly stir in the egg mixture, adding pasta water as needed to create a creamy sauce without scrambling the eggs.'
      ]
    },
    { 
      id: 2, name: 'Chicken Adobo', category: 'Meals', time: '45 mins', img: 'assets/images/chicken-adobo.png',
      info: 'Considered the unofficial national dish of the Philippines, this stew is prized for its long shelf life and deep umami flavor. The meat is braised slowly until it absorbs the perfect balance of salty, sour, and garlicky notes.',
      origin: 'Origin: Philippines',
      ingredients: ['1kg Chicken pieces', '1/2 cup Soy Sauce', '1/4 cup Vinegar', '6 cloves Garlic (crushed)', '2 Bay leaves', 'Whole peppercorns'],
      steps: [
        'In a large pot, combine the chicken, soy sauce, and crushed garlic. Let it marinate for at least 30 minutes.',
        'Place the pot over medium heat and bring to a simmer for about 20 minutes.',
        'Pour in the vinegar and bay leaves, then let it boil without stirring to allow the harsh acidity to cook off.',
        'Lower the heat and simmer until the chicken is tender and the sauce has reduced to your preferred consistency.',
        'Optional: Pan-fry the chicken pieces quickly for a crispy exterior before serving with hot rice.'
      ]
    },
    { 
      id: 3, name: 'Beef Pares', category: 'Meals', time: '1 hour', img: 'assets/images/beef%20pares.png',
      info: 'A beloved Filipino street food combo that features tender, sweet-style braised beef. The name "Pares" means "pairs," referring to the traditional serving of the beef stew alongside garlic fried rice and a clear, flavorful beef broth.',
      origin: 'Origin: Manila, Philippines',
      ingredients: ['500g Beef Brisket', '2 pieces Star Anise', '1/2 cup Soy Sauce', '1/4 cup Brown Sugar', 'Ginger and Garlic'],
      steps: [
        'Boil the beef brisket in water with ginger and salt until it is fork-tender. Set aside the broth for later.',
        'In a separate pan, sauté garlic and ginger until fragrant.',
        'Add the tender beef pieces, soy sauce, sugar, and star anise.',
        'Pour in a cup of the beef broth and simmer over low heat until the sauce thickens into a sweet glaze.',
        'Serve the glazed beef with a side of garlic fried rice and a bowl of the hot beef soup topped with spring onions.'
      ]
    },
    { 
      id: 4, name: 'Pork Sinigang', category: 'Meals', time: '50 mins', img: 'assets/images/Sinigang.jpg',
      info: 'A classic Filipino sour soup that is the ultimate comfort food. The broth is traditionally soured using tamarind and is packed with various vegetables, making it both a healthy and appetizing meal during rainy days.',
      origin: 'Origin: Philippines',
      ingredients: ['500g Pork Belly or Spare Ribs', 'Tamarind soup base', 'Radish', 'Kangkong (water spinach)', 'Tomatoes and Onions', 'Sili ng haba'],
      steps: [
        'Place the pork in a pot with water, tomatoes, and onions. Bring to a boil and remove any scum rising to the top.',
        'Simmer the meat for 30-40 minutes until it becomes tender.',
        'Add the sliced radish and long green chilies, then pour in the tamarind soup base.',
        'Adjust the sourness and saltiness to your taste using fish sauce or salt.',
        'Add the kangkong leaves last, turn off the heat, and let the residual heat cook the greens before serving.'
      ]
    },
    { 
      id: 5, name: 'Chicken Inasal', category: 'Meals', time: '40 mins', img: 'assets/images/chicken_inasal_recipe_1200x.jpg',
      info: 'A unique version of grilled chicken that hails from the Visayas. Unlike traditional BBQ, it uses a marinade of lemongrass, calamansi, and ginger, and is basted with annatto oil which gives it a distinct orange color and smoky aroma.',
      origin: 'Origin: Bacolod City, Philippines',
      ingredients: ['Chicken Leg Quarter', 'Lemongrass', 'Calamansi juice', 'Annatto Oil (Atsuete)', 'Ginger and Garlic', 'Salt'],
      steps: [
        'Pound the lemongrass and ginger to release their juices, then mix with calamansi and salt to create a marinade.',
        'Marinate the chicken for at least 3 hours or overnight for best results.',
        'Prepare the basting sauce by heating annatto seeds in oil until the oil turns bright orange.',
        'Grill the chicken over hot charcoal, basting it frequently with the annatto oil mixture.',
        'Continue grilling until the chicken is cooked through and has a nice charred exterior.'
      ]
    },
    { 
      id: 101, name: 'Pinakbit', category: 'Meals', time: '35 mins', img: 'assets/images/pinakbet-recipe.jpg',
      info: 'An indigenous Filipino vegetable dish that showcases the harvest of the land. It uses fermented shrimp paste (bagoong) to provide a deep, salty contrast to the natural sweetness of the squash and ampalaya.',
      origin: 'Origin: Ilocos Region, Philippines',
      ingredients: ['Squash (Kalabasa)', 'Okra', 'Eggplant', 'String beans', 'Shrimp paste (Bagoong)', 'Pork bits'],
      steps: [
        'In a pan, sauté garlic, onion, and small pieces of pork until the pork is browned.',
        'Add the shrimp paste and cook for a minute to release its aroma.',
        'Put in the squash first and add a little water; simmer until the squash starts to soften.',
        'Add the eggplant, okra, and string beans. Toss gently to coat with the sauce.',
        'Cover and cook for another 5-8 minutes until the vegetables are tender but still vibrant in color.'
      ]
    },
    { 
      id: 102, name: 'Dinuguan', category: 'Meals', time: '50 mins', img: 'assets/images/dinuguan.jpg',
      info: 'A rich, dark, and savory stew often called "chocolate meat" due to its appearance. It is made by simmering pork offal or belly in a gravy of pig blood, vinegar, and spices, resulting in a thick and tangy delicacy.',
      origin: 'Origin: Philippines',
      ingredients: ['Pork belly or innards', '1 cup Pig blood', '1/2 cup Vinegar', 'Green long chili', 'Garlic and Onions'],
      steps: [
        'Sauté garlic and onions, then add the pork pieces and cook until they are lightly browned.',
        'Pour in the vinegar and bring to a boil without stirring to let the acidity mellow out.',
        'Lower the heat and slowly pour in the pig blood while constantly stirring to prevent the blood from curdling into lumps.',
        'Add the green chilies for flavor and aroma, then simmer until the sauce thickens and the meat is tender.',
        'Season with salt or fish sauce before serving with puto or rice.'
      ]
    },
    { 
      id: 103, name: 'Beef Kare-Kare', category: 'Meals', time: '1.5 hours', img: 'assets/images/Kare-kare.png',
      info: 'A festive Filipino stew characterized by its thick, golden-yellow peanut sauce. It is traditionally served during special occasions and is incomplete without a side of sautéed shrimp paste (bagoong).',
      origin: 'Origin: Pampanga, Philippines',
      ingredients: ['Beef Oxtail or Tripe', '1/2 cup Peanut butter', 'Annatto powder (for color)', 'Eggplant and String beans', 'Bagoong'],
      steps: [
        'Pressure cook or boil the beef oxtail until it is very tender. Save the stock.',
        'In a pot, combine peanut butter and annatto powder with a portion of the beef stock, whisking until smooth.',
        'Add the tender beef into the peanut sauce and let it simmer.',
        'Blanch the vegetables (eggplant, string beans, and bok choy) separately to keep them crisp.',
        'Arrange the meat and vegetables in a serving bowl, pour the sauce over, and serve with sautéed shrimp paste on the side.'
      ]
    },
    { 
      id: 104, name: 'Lechon Kawali', category: 'Meals', time: '1 hour', img: 'assets/images/lechon.png', 
      info: 'A crispy fried delight that is a staple in Filipino gatherings. The process involves two main steps: boiling the pork until tender with aromatics, then deep-frying the skin until it puffs up into a golden, crunchy layer.',
      origin: 'Origin: Philippines',
      ingredients: ['Pork belly (slab)', 'Salt and peppercorns', 'Oil for frying', 'Bay leaves', 'Garlic'],
      steps: [
        'Boil the pork slab in a pot with water, garlic, salt, peppercorns, and bay leaves for about 45 minutes.',
        'Remove the pork and pat it extremely dry with paper towels. Let it air dry for at least an hour (or refrigerate uncovered).',
        'Heat a large amount of oil in a deep pan. Carefully place the pork slab in the hot oil.',
        'Deep fry until the skin becomes bubbly and crispy, while the meat remains juicy.',
        'Let it rest for 10 minutes before slicing into bite-sized pieces and serving with liver sauce.'
      ]
    },
    { 
      id: 105, name: 'Pork Sisig', category: 'Meals', time: '40 mins', img: 'assets/images/sisig.png',
      info: 'The ultimate Filipino "pulutan" or appetizer. It is a masterclass in texture, combining chopped grilled pork parts with the tang of calamansi and the spice of fresh chilies, traditionally served on a sizzling hot plate.',
      origin: 'Origin: Angeles City, Pampanga',
      ingredients: ['Pork face/ears', 'White Onion (minced)', 'Red and Green Chili', 'Calamansi', 'Chicken liver (boiled and mashed)'],
      steps: [
        'Boil the pork parts until tender, then grill them over charcoal until they are slightly charred and crispy.',
        'Chop the grilled pork and liver into very small, uniform pieces.',
        'In a hot pan, melt butter and sauté the onions and chilies until fragrant.',
        'Add the chopped pork and mashed liver, tossing them together while adding soy sauce and calamansi juice.',
        'Transfer to a pre-heated sizzling plate, top with a raw egg (optional), and serve immediately.'
      ]
    },

    // --- DRINKS ---
    { 
      id: 106, name: 'Kapeng Barako', category: 'Drinks', time: '10 mins', img: 'assets/images/kape.png',
      info: 'Barako coffee is famous for its strong, pungent aroma and bold, earthy flavor. The name "Barako" is derived from the Filipino word for a male stud (boar), reflecting the coffee’s reputation for being powerful and masculine.',
      origin: 'Origin: Batangas, Philippines',
      ingredients: ['2 tbsp Ground Barako Coffee', '2 cups Water', 'Brown Sugar or Muscovado', 'Optional: Warm Milk'],
      steps: [
        'Bring 2 cups of water to a rolling boil in a pot.',
        'Add the ground Barako coffee and reduce the heat to a simmer.',
        'Let it brew for about 3 to 5 minutes to allow the flavors to fully extract.',
        'Turn off the heat and let the coffee grounds settle at the bottom for a minute.',
        'Carefully pour or strain the coffee into a mug, add your preferred amount of brown sugar, and stir well.'
      ]
    },
    { 
      id: 107, name: 'Buko Pandan Drink', category: 'Drinks', time: '10 mins', img: 'assets/images/pandan.jpg',
      info: 'A creamy and refreshing tropical beverage that highlights the aromatic pairing of young coconut and pandan leaves. It is a popular choice for celebrations and hot summer days due to its cooling properties.',
      origin: 'Origin: Philippines',
      ingredients: ['Fresh Buko water', 'All-purpose Cream', 'Pandan-flavored jelly (cubed)', 'Condensed milk', 'Shredded coconut meat'],
      steps: [
        'In a large pitcher, combine the fresh coconut water and all-purpose cream.',
        'Gradually stir in the condensed milk until you reach your desired level of sweetness.',
        'Add the shredded coconut meat and the green pandan jelly cubes.',
        'Whisk gently to ensure the cream and milk are well-blended with the juice.',
        'Chill in the refrigerator for at least an hour or serve immediately over plenty of ice.'
      ]
    },
    { 
      id: 108, name: 'Sago’t Gulaman', category: 'Drinks', time: '15 mins', img: 'assets/images/gulaman.jpg',
      info: 'A staple Filipino street drink made from a base of "arnibal" (caramelized sugar syrup). It is filled with chewy tapioca pearls and cubes of gelatin, making it both a drink and a snack in one glass.',
      origin: 'Origin: Philippines',
      ingredients: ['Brown sugar syrup (Arnibal)', 'Cooked Sago (tapioca)', 'Gulaman (gelatin) cubes', 'Water and Ice'],
      steps: [
        'Prepare the syrup by melting brown sugar in a pan until caramelized, then adding a little water and vanilla extract.',
        'Cook the sago pearls in boiling water until they become translucent, then drain and rinse.',
        'Cut the prepared gelatin into small squares.',
        'In a tall glass, combine the syrup, sago, and gelatin cubes.',
        'Fill the glass with cold water and lots of crushed ice, then stir well before serving.'
      ]
    },
    { 
      id: 6, name: 'Mango Smoothie', category: 'Drinks', time: '5 mins', img: 'assets/images/mango-banana-smoothie-17.jpg',
      info: 'A refreshing and vibrant tropical blend made from perfectly ripened mangoes. This smoothie is a popular healthy alternative to sugary drinks, offering a smooth texture and a natural energy boost.',
      origin: 'Origin: Philippines',
      ingredients: ['1 Ripe Mango', '1 cup Fresh Milk', '2 tbsp Honey or Sugar', '1/2 cup Crushed Ice'],
      steps: [
        'Slice the mango and scoop out the flesh, discarding the pit.',
        'Place the mango, milk, and sweetener into a blender.',
        'Add the crushed ice to the mixture.',
        'Blend on high speed until the texture is perfectly smooth and creamy.',
        'Pour into a chilled glass and garnish with a fresh mango slice if desired.'
      ]
    },
    { 
      id: 7, name: 'Iced Coffee', category: 'Drinks', time: '5 mins', img: 'assets/images/ice%20coffe.png',
      info: 'The perfect afternoon pick-me-up that combines the boldness of roasted coffee with the smooth richness of milk. It is a versatile drink that can be customized with various syrups and creamers.',
      origin: 'Origin: Algeria (Mazagran style)',
      ingredients: ['1 cup Strong brewed coffee', '2 tbsp Condensed milk or Creamer', 'Sugar to taste', 'Ice cubes'],
      steps: [
        'Brew a fresh cup of strong coffee and let it cool slightly.',
        'While the coffee is warm, stir in the sugar and condensed milk until fully dissolved.',
        'Fill a tall glass to the brim with ice cubes.',
        'Pour the coffee mixture over the ice.',
        'Stir gently to chill the drink quickly and enjoy.'
      ]
    },
    { 
      id: 8, name: 'Buko Juice', category: 'Drinks', time: '5 mins', img: 'assets/images/OIP.png',
      info: 'Often referred to as "nature’s sports drink," this pure coconut water is harvested from young green coconuts. It is naturally sweet, electrolyte-rich, and incredibly hydrating.',
      origin: 'Origin: Tropical regions (Southeast Asia)',
      ingredients: ['1 Fresh Young Coconut', 'Optional: Sugar syrup', 'Ice cubes'],
      steps: [
        'Carefully open the top of the young coconut using a heavy knife.',
        'Pour the fresh coconut water into a pitcher.',
        'Scrape out the soft, jelly-like coconut meat using a spoon.',
        'Mix the meat with the juice and add ice.',
        'Add a touch of syrup if you prefer it sweeter, though it is best enjoyed natural.'
      ]
    },
    { 
      id: 9, name: 'Lemonade', category: 'Drinks', time: '10 mins', img: 'assets/images/Lemonade-Recipe-3.jpg',
      info: 'A timeless classic that balances the sharp acidity of fresh lemons with the sweetness of sugar. This homemade version is far superior to store-bought mixes, offering a crisp and clean citrus flavor.',
      origin: 'Origin: Ancient Egypt',
      ingredients: ['3 Large Lemons', '1 liter Cold Water', '1/2 cup Sugar', 'Mint leaves for garnish'],
      steps: [
        'Roll the lemons on a hard surface to loosen the juices, then squeeze them to get about 1/2 cup of fresh juice.',
        'In a pitcher, combine the lemon juice and sugar.',
        'Add a small amount of warm water first to help the sugar dissolve completely.',
        'Pour in the remaining cold water and stir well.',
        'Add ice and fresh mint leaves before serving in chilled glasses.'
      ]
    },
    { 
      id: 10, name: 'Milk Tea', category: 'Drinks', time: '15 mins', img: 'assets/images/milk%20tea.png',
      info: 'A global phenomenon that combines robust black tea with creamy milk and chewy tapioca pearls. The "bubbles" or pearls provide a unique texture that makes this drink both a beverage and a treat.',
      origin: 'Origin: Taiwan',
      ingredients: ['2 Black Tea bags', '1/2 cup Whole Milk', '1/4 cup Tapioca Pearls (Boba)', 'Brown Sugar syrup'],
      steps: [
        'Steep the tea bags in hot water for about 5 minutes to create a strong concentrate, then let it cool.',
        'Cook the tapioca pearls in boiling water according to the package instructions until chewy.',
        'Coat the cooked pearls in brown sugar syrup.',
        'In a glass, add the pearls, then fill with ice.',
        'Pour in the tea followed by the milk, stir, and serve with a wide straw.'
      ]
    },

    // --- DESSERTS ---
    { 
      id: 109, name: 'Biko', category: 'Desserts', time: '10 mins', img: 'assets/images/Biko.jpg',
      info: 'A classic Filipino rice cake made from glutinous rice and coconut milk. It is topped with "latik" or a thick caramel glaze, known for its chewy texture and the rich, nutty aroma of cooked coconut cream.',
      origin: 'Origin: Philippines',
      ingredients: ['2 cups Glutinous rice', '2 cups Coconut milk', '1.5 cups Brown sugar', '1/2 tsp Salt'],
      steps: [
        'Cook the glutinous rice with slightly less water than usual so it remains a bit firm.',
        'In a separate large wok, simmer the coconut milk and brown sugar over low heat until the mixture thickens into a syrup.',
        'Fold in the cooked rice and stir continuously to prevent it from sticking to the pan.',
        'Keep stirring until the rice has fully absorbed the coconut syrup and becomes very sticky.',
        'Spread the mixture onto a greased tray, top with caramelized coconut sauce, and let it cool completely before slicing.'
      ]
    },
    { 
      id: 110, name: 'Bibingka', category: 'Desserts', time: '40 mins', img: 'assets/images/bibingka.jpg',
      info: 'A festive rice cake traditionally associated with the Christmas season. It is baked with heat from both above and below, often using charcoal, which gives the banana leaf lining a toasted fragrance.',
      origin: 'Origin: Philippines',
      ingredients: ['2 cups Rice flour', '1 cup Sugar', '1.5 cups Coconut milk', '3 Eggs', 'Salted egg and Cheese'],
      steps: [
        'Line a baking pan with a clean banana leaf and preheat your oven to 180°C.',
        'In a bowl, whisk the eggs and sugar, then slowly add the rice flour and coconut milk until smooth.',
        'Pour the batter into the prepared pan.',
        'Bake for about 15 minutes, then temporarily remove to add the salted egg slices and cheese on top.',
        'Return to the oven and bake for another 15-20 minutes until the top is golden brown.'
      ]
    },
    { 
      id: 111, name: 'Suman', category: 'Desserts', time: '1 hour', img: 'assets/images/suman.jpg',
      info: 'A simple yet iconic Filipino snack made of sticky rice. The secret lies in the slow steaming process inside banana leaves, which imparts a distinct herbal aroma.',
      origin: 'Origin: Philippines',
      ingredients: ['2 cups Glutinous rice', '2 cups Coconut milk', 'Salt', 'Wilted Banana leaves'],
      steps: [
        'Soak the glutinous rice in water for 30 minutes, then drain.',
        'Cook the rice in a pot with coconut milk and a pinch of salt, stirring until the liquid is mostly absorbed.',
        'Take a piece of banana leaf, place 2 tablespoons of the rice in the center, and roll it tightly into a cylinder.',
        'Fold the ends of the leaf and secure them by tying them in pairs.',
        'Place the wrapped suman in a steamer and cook for 45 to 60 minutes until the rice is fully soft.'
      ]
    },
    { 
      id: 11, name: 'Chocolate Cake', category: 'Desserts', time: '1 hour', img: 'assets/images/chocolate-cake.jpg',
      info: 'A decadent and moist cake that is a chocolate lover’s dream. This recipe produces a tender crumb and a deep cocoa flavor that pairs perfectly with a rich chocolate ganache or buttercream frosting.',
      origin: 'Origin: United States',
      ingredients: ['2 cups Flour', '3/4 cup Cocoa Powder', '2 cups Sugar', '2 Eggs', '1 cup Hot Water', '1/2 cup Oil'],
      steps: [
        'Whisk together the flour, cocoa, sugar, baking powder, and salt in a large bowl.',
        'Add the eggs, milk, and oil, then beat until well combined.',
        'Carefully stir in the hot water—the batter will be very thin, which is normal.',
        'Pour into a greased cake pan and bake at 180°C for 30 to 35 minutes.',
        'Allow the cake to cool completely before applying your favorite frosting.'
      ]
    },
    { 
      id: 12, name: 'Halo-Halo', category: 'Desserts', time: '15 mins', img: 'assets/images/9f6efb7a69c2c72d69da80df31bf1a56--halo--filipino-food.jpg',
      info: 'The ultimate Filipino summer dessert. "Halo-halo" literally means "mix-mix," and it is an explosion of textures and flavors from sweetened beans, fruits, jellies, and creamy leche flan, all tied together with shaved ice.',
      origin: 'Origin: Philippines (inspired by Japanese Kakigori)',
      ingredients: ['Shaved Ice', 'Evaporated Milk', 'Leche Flan', 'Ube Halaya', 'Sweet beans, Kaong, Nata de coco'],
      steps: [
        'In a tall glass, add a spoonful each of the sweetened beans, fruit preserves, and jellies.',
        'Fill the glass almost to the top with finely shaved ice.',
        'Pour a generous amount of evaporated milk over the ice.',
        'Top with a slice of leche flan and a scoop of ube halaya or ube ice cream.',
        'Serve with a long spoon and mix everything together before eating.'
      ]
    },
    { 
      id: 13, name: 'Leche Flan', category: 'Desserts', time: '45 mins', img: 'assets/images/leche%20plan.png',
      info: 'A creamy, velvet-smooth caramel custard that is a mainstay at every Filipino feast. It is richer than the Spanish flan because it uses more egg yolks and condensed milk, resulting in a dense, melt-in-your-mouth texture.',
      origin: 'Origin: Philippines (Spanish influence)',
      ingredients: ['10 Egg Yolks', '1 can Condensed Milk', '1 can Evaporated Milk', '1 tsp Vanilla extract', '1 cup Sugar'],
      steps: [
        'Place the sugar in a llanera (mold) and heat over low fire until it melts into a golden brown caramel.',
        'In a bowl, gently whisk the egg yolks, condensed milk, evaporated milk, and vanilla—do not beat too hard to avoid air bubbles.',
        'Strain the mixture using a fine mesh to ensure a smooth texture.',
        'Pour the mixture into the caramelized molds and cover with aluminum foil.',
        'Steam for about 30 to 45 minutes until the custard is set, then chill before serving.'
      ]
    },
    { 
      id: 14, name: 'Mango Float', category: 'Desserts', time: '30 mins', img: 'assets/images/mango%20float.png',
      info: 'A modern Filipino favorite that requires no baking. This refrigerator cake is a delightful assembly of sweet mangoes and cream, making it a staple dessert for birthdays and holidays.',
      origin: 'Origin: Philippines',
      ingredients: ['2 packs Graham Crackers', '2 cups All-purpose Cream (chilled)', '1 can Condensed Milk', '3 Large Ripe Mangoes'],
      steps: [
        'Whip the chilled all-purpose cream in a bowl until it doubles in volume, then gently fold in the condensed milk.',
        'In a rectangular container, lay down a single layer of Graham crackers at the bottom.',
        'Spread a layer of the cream mixture over the crackers and top with thinly sliced mangoes.',
        'Repeat the layers (crackers, cream, mangoes) until you fill the container.',
        'Refrigerate for at least 6 hours, or ideally overnight, before serving.'
      ]
    },
    { 
      id: 15, name: 'Ube Halaya', category: 'Desserts', time: '1 hour', img: 'assets/images/Ube-halaya.jpg',
      info: 'A thick, creamy jam made from boiled and mashed purple yam. It is the base for many Filipino ube-flavored treats and is prized for its vibrant natural color and rich, milky flavor.',
      origin: 'Origin: Philippines',
      ingredients: ['1kg Ube (boiled and grated)', '1 can Condensed Milk', '1/2 cup Butter', '1 can Coconut Milk', '1 tsp Vanilla'],
      steps: [
        'Place the grated ube in a large wok over medium-low heat.',
        'Add the condensed milk, coconut milk, and butter.',
        'Stir continuously for 45 minutes to 1 hour—this requires patience as the mixture becomes very thick.',
        'Once the mixture is thick and heavy and starts to pull away from the pan, stir in the vanilla.',
        'Transfer to buttered molds and let it cool until firm.'
      ]
    }
];
  constructor(private route: ActivatedRoute, private navCtrl: NavController) {
    addIcons({ arrowBackOutline, heart, heartOutline, timeOutline });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.recipe = this.allRecipes.find(r => r.id === Number(id));
    this.checkIfFavorite();
  }

  checkIfFavorite() {
    const saved = localStorage.getItem('userFavorites');
    const favorites = saved ? JSON.parse(saved) : [];
    this.isFav = favorites.some((f: any) => f.id === this.recipe?.id);
  }

  toggleFavorite() {
    const saved = localStorage.getItem('userFavorites');
    let favorites = saved ? JSON.parse(saved) : [];
    let message = '';

    if (this.isFav) {
      favorites = favorites.filter((f: any) => f.id !== this.recipe.id);
      this.isFav = false;
      message = `You removed "${this.recipe.name}" from favorites.`;
    } else {
      favorites.push(this.recipe);
      this.isFav = true;
      message = `You added "${this.recipe.name}" to favorites.`;
    }

    localStorage.setItem('userFavorites', JSON.stringify(favorites));
    this.addNotification(message);
  }

  addNotification(message: string) {
    const now = new Date();
    const formattedDate = now.toLocaleString(); 

    const newNotif = { 
      id: Date.now(), 
      message: message, 
      date: formattedDate, 
      isRead: false
    };

    const savedNotifs = localStorage.getItem('user_notifications');
    let currentNotifs = savedNotifs ? JSON.parse(savedNotifs) : [];

    currentNotifs.unshift(newNotif);
    localStorage.setItem('user_notifications', JSON.stringify(currentNotifs));

    const savedCount = localStorage.getItem('notification_count');
    let count = savedCount ? parseInt(savedCount) : 0;
    count++;
    localStorage.setItem('notification_count', count.toString());
  }

  goBack() {
    this.navCtrl.back();
  }
}