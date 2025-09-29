import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryPartnerOrdersComponent } from './delivery-partner-orders.component';

describe('DeliveryPartnerOrdersComponent', () => {
  let component: DeliveryPartnerOrdersComponent;
  let fixture: ComponentFixture<DeliveryPartnerOrdersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeliveryPartnerOrdersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeliveryPartnerOrdersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
