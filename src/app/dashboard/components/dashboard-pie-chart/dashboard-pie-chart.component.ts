import { Component, ElementRef, ViewChild, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, ChartConfiguration, ChartType, registerables } from 'chart.js';
import { DashBoardServiceService } from '../../../services/dashBoard/dash-board-service.service';
import { EntityStats } from '../../dashboard.module';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard-pie-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <h3 class="text-center mb-4">Dashboard Summary (Pie Chart)</h3>
      <canvas #pieCanvas width="400" height="400"></canvas>
    </div>
  `,
  styles: [`
    canvas {
      max-width: 500px;
      margin: auto;
    }
  `]
})
export class DashboardPieChartComponent implements OnInit, AfterViewInit {
  @ViewChild('pieCanvas') pieCanvas!: ElementRef<HTMLCanvasElement>;

  stats: { [key: string]: EntityStats } = {};
  chart!: Chart;

  constructor(private dashboardService: DashBoardServiceService) {}

  ngOnInit(): void {
    console.log("pie Chart run......")
    this.dashboardService.getAllStats().subscribe(data => {
      this.stats = data;
      this.initializeChart(); // Draw chart only when data is ready
    });
  }

  ngAfterViewInit(): void {
    // Chart will be initialized from ngOnInit after data arrives
  }

  initializeChart(): void {
    const ctx = this.pieCanvas.nativeElement.getContext('2d');
    if (!ctx || !this.stats['shop']) return;

    const dynamicData = [
      this.stats['shop']?.response?.total || 0,
      this.stats['delivery']?.response?.total || 0,
      this.stats['product']?.response?.total || 0,
      this.stats['order']?.response?.total || 0,
      this.stats['category']?.response?.total || 0,
    ];

    const chartData: ChartConfiguration<'pie'> = {
      type: 'pie',
      data: {
        labels: ['Shops', 'Delivery Persons', 'Products', 'Orders', 'Categories'],
        datasets: [{
          data: dynamicData,
          backgroundColor: ['#36a2eb', '#E6B49E', '#ffce56', '#9966ff', '#ff6384'],
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top'
          }
        }
      }
    };

    if (this.chart) this.chart.destroy(); // Prevent duplicate charts
    this.chart = new Chart(ctx, chartData);
  }
}
