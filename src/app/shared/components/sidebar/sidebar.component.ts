import { CommonModule, NgClass } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
} from '@angular/router';
import { ComponentRoutes } from '../../utils/component-routes';
import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
  userRole: string;
  // other fields like email, exp, etc.
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, RouterOutlet, NgClass,CommonModule], // Remove NgModule
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'], // Corrected `styleUrls` property name
})
export class SidebarComponent implements OnInit {
  currentRoute: string | undefined;
  routes = ComponentRoutes;
  showUserSubmenu = false;
  showDeliveryPersonSubmenu = false;
  showCategoriesSubmenu = false;
  showProductsSubmenu = false;
  showOrderSubMenu = false;
  userRole: string = '';
  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {

      const token = localStorage.getItem('accessToken');
        if (token) {
          console.log("jwt decode run ====== > " )
          try {
            const decoded = jwtDecode<DecodedToken>(token);
            this.userRole = decoded.userRole;
            console.log('User Role ===== > :', this.userRole);
          } catch  (error) {
            console.error('Invalid token:', error);
          }
        }
    // Set current route on component initialization
    this.currentRoute = this.router.url;
    // alert('Initial route: ' + this.router.url);

    // Subscribe to navigation events
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.currentRoute = event.url;
      }
    });
  }
  toggleUserMenu(): void {
  this.showUserSubmenu = !this.showUserSubmenu;
}
 toggleDeliveryPersonMenu(): void {
  this.showDeliveryPersonSubmenu = !this.showDeliveryPersonSubmenu;
}

toggleCategoriesMenu(): void {
  this.showCategoriesSubmenu = !this.showCategoriesSubmenu;
}
toggleProductsMenu(): void {
  this.showProductsSubmenu = !this.showProductsSubmenu;
}

toggleOrdersMenu(): void {
  this.showOrderSubMenu = !this.showOrderSubMenu;
}

  isActiveRoute(route: string): boolean {
   
    return this.currentRoute === route;
  }


  @HostListener('window:load', ['$event'])
  onWindowLoad(event: Event): void {
    // this.applyActiveClass(this.router.url);
    console.log('====================================11111111111111111111');

    let element = document.getElementById('this.router.url') as HTMLElement;
    element ? element.classList.add('active') : '';
  }
}
