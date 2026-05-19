import { Component, OnInit } from '@angular/core';
import { IonicModule, NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Import Icons
import { addIcons } from 'ionicons';
import { 
  settingsOutline, 
  logOutOutline, 
  cameraOutline,
  homeOutline,
  bookOutline,
  heartOutline,
  person,
  chevronForwardOutline,
  lockClosedOutline,
  notificationsOutline,
  mailOutline,
  personOutline,
  arrowBackOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class ProfilePage implements OnInit {

  nickname: string = 'User';
  username: string = '';
  // Kini ang default image kung wala pa silay na-upload
  profilePicture: string = 'assets/images/default-avatar.png'; 
  notificationCount: number = 0;

  constructor(public navCtrl: NavController) {
    addIcons({ 
      'settings-outline': settingsOutline, 
      'log-out-outline': logOutOutline, 
      'camera-outline': cameraOutline,
      'home-outline': homeOutline,
      'book-outline': bookOutline,
      'heart-outline': heartOutline,
      'person': person,
      'chevron-forward-outline': chevronForwardOutline,
      'lock-closed-outline': lockClosedOutline,
      'notifications-outline': notificationsOutline,
      'mail-outline': mailOutline,
      'person-outline': personOutline,
      'arrow-back-outline': arrowBackOutline
    });
  }

  ngOnInit() {
    this.loadUserData();
  }

  ionViewWillEnter() {
    this.loadUserData();
    this.loadNotificationCount();
  }

  loadUserData() {
    const savedNickname = localStorage.getItem('user_nickname');
    const savedUsername = localStorage.getItem('user_username');

    this.nickname = savedNickname ? savedNickname : 'User';
    this.username = savedUsername ? savedUsername : '';

    // FIX: Unique Profile Picture base sa Username
    if (this.username) {
      // Mogamit ta og key nga naay username (e.g., profile_pic_test@gmail.com)
      const userSpecificPic = localStorage.getItem('profile_pic_' + this.username);
      
      if (userSpecificPic) {
        this.profilePicture = userSpecificPic;
      } else {
        // Kung bag-o nga user ug wala pay picture, ibalik sa default/blank
        this.profilePicture = 'assets/images/default-avatar.png';
      }
    }
  }

  loadNotificationCount() {
    const savedCount = localStorage.getItem('notification_count');
    this.notificationCount = savedCount ? parseInt(savedCount) : 0;
  }

  goBack() {
    this.navCtrl.back();
  }

  goToNotifications() {
    this.navCtrl.navigateForward('/notification');
  }

  goToSettings() {
    this.navCtrl.navigateForward('/setting');
  }

  onFileSelected(event: any) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e: any) => {
      const image = e.target.result;
      this.profilePicture = image;
      
      // FIX: I-save ang picture nga naka-link sa username sa current user
      if (this.username) {
        localStorage.setItem('profile_pic_' + this.username, image);
      }
    };
    reader.readAsDataURL(file);
  }

  onLogout() {
    // Tangtangon ang session data
    localStorage.removeItem('user_nickname');
    localStorage.removeItem('user_username');
    localStorage.removeItem('current_user_email');
    localStorage.removeItem('isLoggedIn'); 
    
    this.navCtrl.navigateRoot('/login');
  }
}