import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewlyArrivedBrandsComponent } from './newly-arrived-brands.component';

describe('NewlyArrivedBrandsComponent', () => {
  let component: NewlyArrivedBrandsComponent;
  let fixture: ComponentFixture<NewlyArrivedBrandsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewlyArrivedBrandsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewlyArrivedBrandsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
