import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TableConfig } from '../../../shared/components/model/table-config';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../../services/order/order.service';
import { DeliveryPerson, DeliveryPersonService } from '../../../services/deliveryPerson/delivery-person.service';
import { CommonModule } from '@angular/common';
import { Chart, ChartOptions } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
@Component({
  selector: 'app-delivery-partner-dashboard',
  imports: [CommonModule, NgChartsModule],
  templateUrl: './delivery-partner-dashboard.component.html',
  styleUrl: './delivery-partner-dashboard.component.css'
})
export class DeliveryPartnerDashboardComponent implements OnInit {
  stats = [
    { title: 'Assigned', count: 0, icon: 'bi bi-truck', color: 'primary' },
    { title: 'Picked Up', count: 0, icon: 'bi bi-box-seam', color: 'warning' },
    { title: 'Delivered', count: 0, icon: 'bi bi-check-circle', color: 'success' },
    { title: 'Cancelled', count: 0, icon: 'bi bi-hourglass-split', color: 'info' },
  ];

  chartData = {
    labels: ['Assigned', 'Picked Up', 'Delivered', 'Cancelled'],
    datasets: [{
      data: [0, 0, 0, 0],
      backgroundColor: ['#0d6efd', '#ffc107', '#198754', '#0dcaf0']
    }]
  };

  chartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  constructor(private orderService: OrderService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.orderService.getDeliveryPersonOrderSummary().subscribe((data) => {
      console.log("Delivery Partner Dashboard data === > ", data);
      this.stats[0].count = data.ASSIGNED;
      this.stats[1].count = data.PICKED_UP;
      this.stats[2].count = data.DELIVERED;
      this.stats[3].count = data.CANCELLED;

      this.chartData.datasets[0].data = [
        data.ASSIGNED,
        data.PICKED_UP,
        data.DELIVERED,
        data.CANCELLED
      ];
      console.log("Delivery Partner Dashboard initialized" + this.chartData.datasets[0].data);
      this.cdr.detectChanges();
    });
  }
}
