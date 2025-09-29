import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DeliveryPersonService } from '../../../services/deliveryPerson/delivery-person.service';
import { CommonModule, Location } from '@angular/common';

@Component({
  selector: 'app-delivery-person-details',
  imports: [CommonModule],
  templateUrl: './delivery-person-details.component.html',
  styleUrl: './delivery-person-details.component.css'
})
export class DeliveryPersonDetailsComponent {
constructor(private route: ActivatedRoute,private location: Location, private deliveryPersonService: DeliveryPersonService) {}
deliveryPerson: any = null;
ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  this.deliveryPersonService.getDeliveryById(id).subscribe(data => {
    this.deliveryPerson = data;
    console.log('Delivery Person Data:', this.deliveryPerson );

  });
  }
  goBack(): void {
    this.location.back(); // Navigates to the previous page in history
  }

}
