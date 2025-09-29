import { Component, OnInit } from '@angular/core';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { RouterOutlet } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { CommonModule } from '@angular/common';
interface DecodedToken {
  userRole: string;
  // other fields like email, exp, etc.
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SidebarComponent,NavbarComponent,RouterOutlet,CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
    userRole: string = '';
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
      }

}
