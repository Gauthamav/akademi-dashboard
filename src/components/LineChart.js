'use client';

import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler);

export default function LineChart() {
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const yellowData = [0, 25, 80, 50, 5, 25, 45, 35, 25, 50, 80, 60];
  const redData = [15, 30, 40, 25, 10, 30, 60, 25, 10, 35, 90, 40];

  const data = {
    labels,
    datasets: [
      {
        label: 'Yellow Line',
        data: yellowData,
        borderColor: '#FCC43E',
        borderWidth: 5,
        cubicInterpolationMode: 'monotone',
        tension: 0.7,
        fill: true,
        pointRadius: 0,
        borderCapStyle: 'round',
        borderJoinStyle: 'round',
        backgroundColor: ctx => {
          const { chart } = ctx;
          const { ctx: canvasCtx, chartArea } = chart;
          if (!chartArea) return null;
          const gradient = canvasCtx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradient.addColorStop(0, 'rgba(252, 196, 62, 0.4)');
          gradient.addColorStop(1, 'rgba(252, 196, 62, 0)');
          return gradient;
        },
      },
      {
        label: 'Red Line',
        data: redData,
        borderColor: '#FB7D5B',
        borderWidth: 5,

        cubicInterpolationMode: 'monotone', // ⭐ IMPORTANT
        tension: 0.7,

        fill: true,
        borderCapStyle: 'round',
        borderJoinStyle: 'round',
        pointRadius: ctx => (ctx.dataIndex === 6 ? 9 : 0),
        pointBackgroundColor: ctx => (ctx.dataIndex === 6 ? '#FFFFFF' : '#FB7D5B'),
        pointBorderColor: '#FB7D5B',
        pointBorderWidth: ctx => (ctx.dataIndex === 6 ? 7 : 1),
        backgroundColor: ctx => {
          const { chart } = ctx;
          const { ctx: canvasCtx, chartArea } = chart;
          if (!chartArea) return null;
          const gradient = canvasCtx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradient.addColorStop(0, 'rgba(251, 125, 91, 0.4)');
          gradient.addColorStop(1, 'rgba(251, 125, 91, 0)');
          return gradient;
        },
      },
    ],
  };

  const gradientBackgroundPlugin = {
    id: 'gradientBackground',
    beforeDraw: chart => {
      const { ctx, chartArea } = chart;
      if (!chartArea) return;

      const gradientBg = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
      gradientBg.addColorStop(0, '#F3F4FF');
      gradientBg.addColorStop(1, '#E8EAFB');

      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(chartArea.left, chartArea.top, chartArea.width, chartArea.height);
      ctx.restore();
    },
  };

  const verticalLinePlugin = {
    id: 'verticalLine',
    afterDatasetsDraw: chart => {
      const ctx = chart.ctx;
      const julyIndex = 6;
      const xScale = chart.scales.x;
      const chartArea = chart.chartArea;
      const x = xScale.getPixelForTick(julyIndex);
      const { top, bottom } = chartArea;

      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([6, 6]);
      ctx.moveTo(x, top + 100);
      ctx.lineTo(x, bottom);
      ctx.strokeStyle = '#303972';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    },
  };

  const extendedVerticalLinePlugin = {
    id: 'extendedVerticalLine',
    afterDatasetsDraw: chart => {
      const ctx = chart.ctx;
      const xScale = chart.scales.x;
      const chartArea = chart.chartArea;

      const { top, bottom } = chartArea;

      ctx.save();
      ctx.strokeStyle = '#C1BBEB';
      ctx.lineWidth = 1;

      xScale.ticks.forEach((_, index) => {
        const x = xScale.getPixelForTick(index);
        ctx.beginPath();
        ctx.moveTo(x, top - 30);
        ctx.lineTo(x, bottom - 60);
        ctx.stroke();
      });

      ctx.restore();
    },
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: {
        grid: {
          display: true,
          color: '#C1BBEB',
          drawBorder: false,
        },
        ticks: {
          color: '#A098AE',
          font: { size: 15 },
          padding: 30,
        },
        border: { display: false },
      },
      y: {
        min: 0,
        max: 100,
        ticks: {
          stepSize: 25,
          color: '#A098AE',
          font: { size: 15 },
          padding: 30,
        },
        grid: {
          display: false,
          drawBorder: false,
        },
      },
    },
  };

  return (
    <div className="max-w-full pt-4 h-[340px]">
      <Line
        data={data}
        options={options}
        plugins={[gradientBackgroundPlugin, extendedVerticalLinePlugin, verticalLinePlugin]}
      />
    </div>
  );
}
