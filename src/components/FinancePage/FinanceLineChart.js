"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler);

export default function FinanceLineChart() {
  const labels = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const yellowData = [0, 25, 80, 50, 1, 25, 45, 35, 25, 50, 60, 50];
  const redData = [15, 30, 40, 25, 10, 30, 60, 25, 10, 35, 90, 30];

  const data = {
    labels,
    datasets: [
      {
        label: "Yellow Line",
        data: yellowData,
        borderColor: "#FCC43E",
        borderWidth: 6,
        tension: 0.4,
        fill: true,
        pointRadius: 0,
        borderCapStyle: "round",
        borderJoinStyle: "round",
        backgroundColor: (ctx) => {
          const { chart } = ctx;
          const { ctx: canvasCtx, chartArea } = chart;
          if (!chartArea) return null;
          const gradient = canvasCtx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );
          gradient.addColorStop(0, "rgba(252, 196, 62, 0.4)");
          gradient.addColorStop(1, "rgba(252, 196, 62, 0)");
          return gradient;
        },
      },
      {
        label: "Red Line",
        data: redData,
        borderColor: "#FB7D5B",
        borderWidth: 6,
        tension: 0.4,
        fill: true,
        borderCapStyle: "round",
        borderJoinStyle: "round",
        pointRadius: (ctx) => (ctx.dataIndex === 6 ? 9 : 0),
        pointBackgroundColor: (ctx) =>
          ctx.dataIndex === 6 ? "#FFFFFF" : "#FB7D5B",
        pointBorderColor: "#FB7D5B",
        pointBorderWidth: (ctx) => (ctx.dataIndex === 6 ? 7 : 1),
        backgroundColor: (ctx) => {
          const { chart } = ctx;
          const { ctx: canvasCtx, chartArea } = chart;
          if (!chartArea) return null;
          const gradient = canvasCtx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );
          gradient.addColorStop(0, "rgba(251, 125, 91, 0.4)");
          gradient.addColorStop(1, "rgba(251, 125, 91, 0)");
          return gradient;
        },
      },
    ],
  };


  function customTooltipHandler(context) {
    let tooltipEl = document.getElementById("chartjs-custom-tooltip");

    if (!tooltipEl) {
      tooltipEl = document.createElement("div");
      tooltipEl.id = "chartjs-custom-tooltip";
      tooltipEl.className =
        "absolute pointer-events-none transition-all duration-200";
      document.body.appendChild(tooltipEl);
    }

    const { chart, tooltip } = context;
    if (tooltip.opacity === 0) {
      tooltipEl.style.opacity = 0;
      return;
    }

    const position = chart.canvas.getBoundingClientRect();
    const value = '$1,345'
    const label = 'July 2020'

    
    tooltipEl.innerHTML = `
      <div class="relative max-w-[105px] w-full bg-[#4D44B5] text-white rounded-xl px-4 py-3 shadow-lg text-center">
        <p class="font-semibold text-sm">${label}</p>
        <p class="font-bold text-lg">${value}</p>
        <div class="absolute left-1/2 -bottom-1 w-3 h-3 bg-[#4D44B5] rotate-45 transform -translate-x-1/2"></div>
      </div>
    `;

    tooltipEl.style.opacity = 1;
    tooltipEl.style.position = "absolute";
    tooltipEl.style.left =
      position.left + window.pageXOffset + tooltip.caretX - 50 + "px";
    tooltipEl.style.top =
      position.top + window.pageYOffset + tooltip.caretY - 90 + "px";
    tooltipEl.style.zIndex = 9999;
  }


  const verticalLinePlugin = {
    id: "verticalLine",
    afterDatasetsDraw: (chart) => {
      const ctx = chart.ctx;
      const julyIndex = 6;
      const xScale = chart.scales.x;
      const chartArea = chart.chartArea;
      const x = xScale.getPixelForTick(julyIndex);
      const { top, bottom } = chartArea;

      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([6, 6]);
      ctx.moveTo(x, top);
      ctx.lineTo(x, bottom);
      ctx.strokeStyle = "#303972";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    },
  };

  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: false,
        external: (ctx) => customTooltipHandler(ctx),
      },
    },
    scales: {
      x: {
        grid: { color: "#C1BBEB", drawBorder: false },
        ticks: { color: "#A098AE", font: { size: 14 } },
      },
      y: {
        min: 0,
        max: 100,
        ticks: { stepSize: 25, color: "#A098AE", font: { size: 14 } },
        grid: { display: false },
      },
    },
  };

  return (
    <div className="relative max-w-full w-[90%] mx-auto h-[340px]">
      <Line data={data} options={options} plugins={[verticalLinePlugin]} />
    </div>
  );
}