import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full',
  },
  {
    path: 'splash',
    loadComponent: () => import('./splash/splash.page').then(m => m.SplashPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'signup',
    loadComponent: () => import('./signup/signup.page').then(m => m.SignupPage),
  },
  {
    path: 'homepage',
    loadComponent: () => import('./homepage/homepage.page').then(m => m.HomePage),
  },
  {
    path: 'recipes', 
    loadComponent: () => import('./recipelist/recipelist.page').then(m => m.RecipesPage),
  },
  {
    path: 'favorites',
    loadComponent: () => import('./favorites/favorites.page').then(m => m.FavoritesPage),
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile.page').then(m => m.ProfilePage),
  },
  {
    path: 'notification',
    loadComponent: () => import('./notification/notification.page').then(m => m.NotificationsPage)
  },
  {
    path: 'popular',
    loadComponent: () => import('./popular/popular.page').then(m => m.PopularPage)
  },
  {
    path: 'details/:id',
    loadComponent: () => import('./details/details.page').then(m => m.DetailsPage)
  },
  {
    path: 'setting',
    loadComponent: () => import('./setting/setting.page').then(m => m.SettingsPage)
  },
  {
    path: 'information',
    loadComponent: () => import('./information/information.page').then(m => m.InformationPage)
  },
  {
    path: 'result',
    loadComponent: () => import('./result/result.page').then(m => m.ResultPage)
  },
  {
    path: 'about',
    loadComponent: () => import('./about/about.page').then(m => m.AboutPage)
  },
  /* KINI ANG GIDUGANG PARA SA SUPPORT PAGE */
  {
    path: 'support',
    loadComponent: () => import('./support/support.page').then(m => m.SupportPage)
  },
  {
    path: 'forgot',
    loadComponent: () => import('./forgot/forgot.page').then( m => m.ForgotPage)
  },
];