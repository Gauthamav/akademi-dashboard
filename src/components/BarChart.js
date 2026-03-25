"use client";

import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';



ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function BarChart() {





  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Dataset 1',
        data: [73, 55, 29, 38, 20, 82, 54],
        backgroundColor: '#FB7B5C',
        borderRadius: 6,
        barThickness: 14,
      },
      {
        label: 'Dataset 2',
        data: [96, 43, 35, 48, 28, 65, 72],
        backgroundColor: '#FFC542',
        borderRadius: 6,
        barThickness: 14,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    scales: {
      x: {
        grid: { display: true },
        border: { display: false },
        ticks: { color: '#9CA3AF', font: { size: 13 } },
      },
      y: {
        min: 0,
        max: 100,
        ticks: { stepSize: 20, color: '#9CA3AF', font: { size: 12 } },
        grid: { color: '#E5E7EB', drawBorder: false },
        border: { display: false },
      },
    },
  };


  const customLabelPlugin = {
    id: 'customLabel',
    afterDatasetsDraw: (chart) => {
      const ctx = chart.ctx;
      const meta = chart.getDatasetMeta(1);
      const bar = meta.data[3]; 
      if (!bar) return;

      const x = bar.x;
      const y = bar.y - 60;
      const width = 100;
      const height = 82;
      const radius = 8;

      ctx.save();
      ctx.fillStyle = '#4D44B5';

      ctx.beginPath();
      ctx.moveTo(x - width / 2 + radius, y - height / 2);
      ctx.lineTo(x + width / 2 - radius, y - height / 2);
      ctx.quadraticCurveTo(x + width / 2, y - height / 2, x + width / 2, y - height / 2 + radius);
      ctx.lineTo(x + width / 2, y + height / 2 - radius);
      ctx.quadraticCurveTo(x + width / 2, y + height / 2, x + width / 2 - radius, y + height / 2);
      ctx.lineTo(x - width / 2 + radius, y + height / 2);
      ctx.quadraticCurveTo(x - width / 2, y + height / 2, x - width / 2, y + height / 2 - radius);
      ctx.lineTo(x - width / 2, y - height / 2 + radius);
      ctx.quadraticCurveTo(x - width / 2, y - height / 2, x - width / 2 + radius, y - height / 2);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(x - 8, y + height / 2);
      ctx.lineTo(x, y + height / 2 + 8);
      ctx.lineTo(x + 8, y + height / 2);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 16px Poppins';
      ctx.textAlign = 'center';
      ctx.fillText('42%', x, y - 5);

      ctx.font = '13px Poppins';
      ctx.fillText('982 Income', x, y + 12);
      ctx.restore();
    },
  };

  return (
    <div  className="bg-white rounded-4xl pt-4 h-full max-w-full w-full  flex items-center justify-center">

      <Bar  data={data} options={options} plugins={[customLabelPlugin]} />
    </div>
  );
}
