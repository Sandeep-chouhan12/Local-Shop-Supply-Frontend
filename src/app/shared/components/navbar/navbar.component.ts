import { AfterViewInit, Component, EventEmitter, Input, input, Output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { catchError, map, Observable } from 'rxjs';
import { UserService } from '../../../services/shop/shop.service';
import { ComponentRoutes } from '../../../shared/utils/component-routes';
import { PopUpComponent } from '../pop-up/pop-up.component';
import { UserInfoService } from '../../../services/User/user-info.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchServiceService } from '../../../services/search/search-service.service';
import { AuthService } from '../../../auth/services/auth.service';
import { ServiceNotificationService } from '../../../services/notification/service-notification.service';
import { Notification } from '../../../Notifications/notification/notification.module';



@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink,CommonModule,FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  componentRoutes = ComponentRoutes;
  user: any;
  notifications: Notification[] = [];
  hasUnseenNotifications = false;

  cartItemCount: number = 0;
  searchQuery : string='';
  constructor(private router: Router,
     private userInfoService: UserInfoService,
     private authService:AuthService,
     private searchService: SearchServiceService,
     private notificationService: ServiceNotificationService // Assuming you have a NotificationService to fetch notifications
    // private sidebar:SidebarComponent
  ) { }
  ngOnInit() {

    console.log("nav bar called ")

    this.userInfoService.getUser().subscribe({
      next: (data) => {
        this.user = data;
        console.log('✅ User Details Data:', this.user);
      },
      error: (err) => {
        console.error('❌ Error fetching user details:', err);
        // Optional: Show error to user or redirect
      }
    });

    this.loadNotifications();

  }
  loadNotifications() {
     this.notificationService.getUserNotifications().subscribe({
      next: (data) => {
        this.notifications = data.response;
        this.hasUnseenNotifications = this.notifications.some(n => !n.seen);
        console.log('✅ Notifications Data:', this.notifications);
        console.log('Has unseen notifications:', this.hasUnseenNotifications);
      },
      error: (err) => {
        console.error('Failed to load notifications:', err);
      }
    });
  }
    clearAllNotifications() {
      console.log('Clearing all notifications...');
    this.notificationService.clearAll().subscribe({
      next: () => {
        this.notifications = [];
      },
      error: (err) => console.error('Clear failed:', err)
    });
  }
  markNotificationsAsSeen() {
    console.log('Marking all notifications as seen...');
  this.notificationService.markAllAsSeen().subscribe({
    next: () => {
      console.log('All notifications marked as seen');
      this.notifications.forEach(n => n.seen = true);
      this.hasUnseenNotifications = false;
      // Optionally update local status of notifications
      // this.notifications.forEach(n => n. = 'READ');
    },
    error: (err) => {
      console.error('Error marking notifications as seen:', err);
    }
  });
}

  navigateTo(url?: string) {
    if (url) {
      this.router.navigateByUrl(url);
    }
  }

 logOut(): void {
  console.log('Logging out...');
  this.authService.logout().subscribe({
    next: () => {
      // Successful logout
      localStorage.clear();
      this.router.navigate(['']);
    },
    error: () => {
      // Ignore error, still logout locally
      localStorage.clear();
      this.router.navigate(['']);
    }
  });
}

toggleSidebar() {
  // your sidebar toggle logic here
}

onSearch() {
  console.log('Searching for:' + this.searchQuery);
  this.searchService.setSearchText(this.searchQuery);
  this.router.navigate([ComponentRoutes.SEARCH_PRODUCT_BASE_ROUTES])
}


goToCart() {
 
  console.log('Navigating to cart...');
   this.router.navigate([ComponentRoutes.VIEW_CART_BASE_ROUTES]);
}
}

function toSignal(arg0: Observable<unknown>, arg1: { initialValue: null; }): any {
  throw new Error('Function not implemented.');
}

function of(arg0: null) {
  throw new Error('Function not implemented.');
}
