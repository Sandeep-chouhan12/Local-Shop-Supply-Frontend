import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliveryPersonRegistrationComponent } from './delivery-person-registration.component';

describe('DeliveryPersonRegistrationComponent', () => {
  let component: DeliveryPersonRegistrationComponent;
  let fixture: ComponentFixture<DeliveryPersonRegistrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeliveryPersonRegistrationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeliveryPersonRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
