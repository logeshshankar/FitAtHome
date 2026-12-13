import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  effect,
  input,
} from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="chart" [style.height.px]="height()">
      <canvas
        #canvas
        role="img"
        [attr.aria-label]="ariaLabel() || label() + ' chart'"
      ></canvas>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }

      .chart {
        position: relative;
        width: 100%;
      }
    `,
  ],
})
export class ChartComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') private canvas?: ElementRef<HTMLCanvasElement>;

  readonly type = input<'bar' | 'line'>('bar');  readonly labels = input<string[]>([]);
  readonly values = input<number[]>([]);
  readonly label = input('Activity');
  readonly suffix = input('min');
  readonly height = input(260);
  readonly ariaLabel = input('');

  private chart?: Chart;

  constructor() {
    effect(() => {
      const labels = this.labels();
      const values = this.values();
      if (!this.chart) return;

      this.chart.data.labels = labels;
      const dataset = this.chart.data.datasets[0];
      if (dataset) {
        dataset.data = values;
      }
      this.chart.update();
    });
  }

  ngAfterViewInit(): void {
    if (!this.canvas) return;
    this.chart = new Chart(this.canvas.nativeElement, this.buildConfig());
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
    this.chart = undefined;
  }

  private buildConfig(): ChartConfiguration {
    const isLine = this.type() === 'line';
    const values = this.values();

    return {
      type: this.type(),
      data: {
        labels: this.labels(),
        datasets: [
          {
            label: this.label(),
            data: values,
            backgroundColor: isLine ? 'rgba(183, 243, 74, 0.24)' : '#b7f34a',
            borderColor: isLine ? '#171717' : '#a5e232',
            borderWidth: isLine ? 2.5 : 0,
            borderRadius: isLine ? 0 : 8,
            borderSkipped: false,
            fill: isLine,
            tension: 0.4,
            pointBackgroundColor: '#171717',
            pointBorderColor: '#f7f8f4',
            pointBorderWidth: 2,
            pointRadius: isLine ? 4 : 0,
            pointHoverRadius: isLine ? 6 : 0,
            maxBarThickness: 34,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 700, easing: 'easeOutQuart' },
        interaction: { intersect: false, mode: 'index' },
        layout: { padding: { top: 10, right: 4, bottom: 0, left: 0 } },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#171717',
            titleColor: '#ffffff',
            bodyColor: 'rgba(255,255,255,0.72)',
            titleFont: { family: 'Sora', size: 12, weight: 600 },
            bodyFont: { family: 'Manrope', size: 12 },
            padding: 12,
            cornerRadius: 10,
            displayColors: false,
            callbacks: {
              label: (context) => `${context.formattedValue} ${this.suffix()}`,
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: {
              color: '#8b8e84',
              font: { family: 'Manrope', size: 11, weight: 600 },
              maxRotation: 0,
              autoSkipPadding: 12,
            },
          },
          y: {
            beginAtZero: true,
            grid: { color: '#eef0e8' },
            border: { display: false },
            ticks: {
              color: '#a0a399',
              font: { family: 'Manrope', size: 11 },
              precision: 0,
              maxTicksLimit: 5,
            },
          },
        },
      },
    };
  }
}
