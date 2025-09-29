import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { DashBoardServiceService } from '../../../services/dashBoard/dash-board-service.service';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard-order-bar-chart',
  templateUrl: './dashboard-order-bar-chart.component.html',
  styleUrls: ['./dashboard-order-bar-chart.component.css']
})
export class DashboardOrderBarChartComponent implements AfterViewInit {
  @ViewChild('barCanvas') barCanvas!: ElementRef<HTMLCanvasElement>;

  constructor(private dashboardService: DashBoardServiceService) {}

  ngAfterViewInit(): void {
    Chart.register(...registerables);
     console.log("ng after init called ...........s")
    this.dashboardService.getOrderStatusCounts().subscribe(response => {
      const labels = ['PLACED', 'VERIFIED', 'ASSIGNED', 'DELIVERED', 'CANCELLED'];
      const data = labels.map(status => response[status] || 0);
      console.log("data ORder=== > " +data)
      const ctx = this.barCanvas.nativeElement.getContext('2d');
      if (!ctx) return;

      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Order Status Count',
            data: data,
            backgroundColor: [
              '#42A5F5', // PLACED
              '#66BB6A', // VERIFIED
              '#FFA726', // ASSIGNED
              '#26C6DA', // DELIVERED
              '#EF5350'  // CANCELLED
            ],
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: { enabled: true }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: { precision: 0 }
            }
          }
        }
      });
    });
  }
}
