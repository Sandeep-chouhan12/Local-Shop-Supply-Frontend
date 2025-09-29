import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardOrderBarChartComponent } from './dashboard-order-bar-chart.component';

describe('DashboardOrderBarChartComponent', () => {
  let component: DashboardOrderBarChartComponent;
  let fixture: ComponentFixture<DashboardOrderBarChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardOrderBarChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardOrderBarChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
