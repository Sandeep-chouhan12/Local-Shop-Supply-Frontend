import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DeliveryAddress, UserService } from '../../../services/shop/shop.service';
import { CommonModule, Location } from '@angular/common';

@Component({
  selector: 'app-user-details',
  imports: [CommonModule],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.css'
})
export class UserDetailsComponent {

constructor(private route: ActivatedRoute,private location: Location , private userService: UserService) {}

user: any = null;
currentAddressIndex = 0;
sortedAddresses: DeliveryAddress[] = [];

 ngOnInit() {
  const userId = this.route.snapshot.paramMap.get('id');
  console.log('User ID:', userId);
  this.userService.getShopById(userId).subscribe(data => {
    this.user = data;
     console.log('Shop Details Data:', this.user );

     if (this.user.address?.length) {
    // Show default address first, then others
    const defaultAddr = this.user.address.find((a: { isDefault: any; }) => a.isDefault);
    const otherAddrs = this.user.address.filter((a: { isDefault: any; }) => !a.isDefault);
    this.sortedAddresses = defaultAddr ? [defaultAddr, ...otherAddrs] : [...this.user.address];
  }
  });

  
}


nextAddress() {
  if (this.currentAddressIndex < this.sortedAddresses.length - 1) {
    this.currentAddressIndex++;
  }
}

prevAddress() {
  if (this.currentAddressIndex > 0) {
    this.currentAddressIndex--;
  }
}
 goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }
}
