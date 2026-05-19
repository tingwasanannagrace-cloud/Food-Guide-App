import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class SplashPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    setTimeout(() => {
      // I-check nato kung naka-signup na ba ang user kaniadto
      const hasAccount = localStorage.getItem('user_nickname');

      if (hasAccount) {
        // Kung naay nickname, diretso sa Home
        this.router.navigateByUrl('/homepage');
      } else {
        // Kung wala pa, adto sa Login/Signup page
        // I-change ni kung unsay exact name sa imong login page (e.g., 'login')
        this.router.navigateByUrl('/login'); 
      }
    }, 9000); // 3 ka segundo nga hulat
  }
}