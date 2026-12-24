import { useEffect, useRef } from 'react';
import { TrendingUp } from 'lucide-react';

interface SpectrumChartProps {
  data: number[];
  width?: number;
  height?: number;
}

export default function SpectrumChart({
  data,
  width = 800,
  height = 400,
}: SpectrumChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || data.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const padding = { top: 50, right: 50, bottom: 70, left: 90 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
    gradient.addColorStop(0, 'rgba(30, 58, 138, 0.1)');
    gradient.addColorStop(1, 'rgba(30, 58, 138, 0)');

    ctx.clearRect(0, 0, width, height);

    const minValue = Math.min(...data);
    const maxValue = Math.max(...data);
    const valueRange = maxValue - minValue;

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Generated Transmission Spectrum', width / 2, 25);

    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = padding.top + (chartHeight / 5) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      ctx.stroke();

      const value = maxValue - (valueRange / 5) * i;
      ctx.fillStyle = '#64748b';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(value.toFixed(4), padding.left - 15, y + 4);
    }

    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    data.forEach((value, index) => {
      const x = padding.left + (chartWidth / (data.length - 1)) * index;
      const y =
        padding.top +
        chartHeight -
        ((value - minValue) / valueRange) * chartHeight;
      ctx.lineTo(x, y);
    });
    ctx.lineTo(width - padding.right, height - padding.bottom);
    ctx.lineTo(padding.left, height - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();

    data.forEach((value, index) => {
      const x = padding.left + (chartWidth / (data.length - 1)) * index;
      const y =
        padding.top +
        chartHeight -
        ((value - minValue) / valueRange) * chartHeight;

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    ctx.fillStyle = '#1e3a8a';
    ctx.font = 'bold 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Wavelength Index', width / 2, height - 15);

    ctx.save();
    ctx.translate(20, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Flux', 0, 0);
    ctx.restore();

    const tickCount = 10;
    for (let i = 0; i <= tickCount; i++) {
      const x = padding.left + (chartWidth / tickCount) * i;
      const index = Math.round((data.length / tickCount) * i);
      ctx.fillStyle = '#64748b';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(index.toString(), x, height - padding.bottom + 25);

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, height - padding.bottom);
      ctx.lineTo(x, height - padding.bottom + 5);
      ctx.stroke();
    }
  }, [data, width, height]);

  return (
    <div className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-lg">
      <div className="flex items-center space-x-2 mb-4">
        <TrendingUp className="w-5 h-5 text-blue-900" />
        <h3 className="text-base font-semibold text-gray-800">Spectrum Visualization</h3>
      </div>
      <div className="overflow-x-auto">
        <canvas ref={canvasRef} width={width} height={height} className="w-full" />
      </div>
    </div>
  );
}
