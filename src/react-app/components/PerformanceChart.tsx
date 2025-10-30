import { useEffect, useRef } from 'react';

interface PerformanceChartProps {
  fps: number;
  cpuUsage: number;
}

export default function PerformanceChart({ fps, cpuUsage }: PerformanceChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fpsHistoryRef = useRef<number[]>([]);
  const cpuHistoryRef = useRef<number[]>([]);
  const maxDataPoints = 60;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Update history
    fpsHistoryRef.current.push(fps);
    cpuHistoryRef.current.push(cpuUsage);
    
    if (fpsHistoryRef.current.length > maxDataPoints) {
      fpsHistoryRef.current.shift();
      cpuHistoryRef.current.shift();
    }

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Setup canvas
    const width = canvas.width;
    const height = canvas.height;
    const padding = 20;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Draw grid
    ctx.strokeStyle = 'rgba(75, 85, 99, 0.3)';
    ctx.lineWidth = 1;

    // Horizontal grid lines
    for (let i = 0; i <= 4; i++) {
      const y = padding + (chartHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Vertical grid lines
    for (let i = 0; i <= 6; i++) {
      const x = padding + (chartWidth / 6) * i;
      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, height - padding);
      ctx.stroke();
    }

    // Draw FPS line
    if (fpsHistoryRef.current.length > 1) {
      ctx.strokeStyle = '#60A5FA';
      ctx.lineWidth = 2;
      ctx.beginPath();

      fpsHistoryRef.current.forEach((value, index) => {
        const x = padding + (chartWidth / (maxDataPoints - 1)) * index;
        const y = height - padding - (value / 120) * chartHeight; // Assuming max FPS of 120
        
        if (index === 0) {
          ctx.moveTo(x, Math.max(padding, y));
        } else {
          ctx.lineTo(x, Math.max(padding, y));
        }
      });
      
      ctx.stroke();
    }

    // Draw CPU line
    if (cpuHistoryRef.current.length > 1) {
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 2;
      ctx.beginPath();

      cpuHistoryRef.current.forEach((value, index) => {
        const x = padding + (chartWidth / (maxDataPoints - 1)) * index;
        const y = height - padding - (value / 100) * chartHeight; // CPU is 0-100%
        
        if (index === 0) {
          ctx.moveTo(x, Math.max(padding, y));
        } else {
          ctx.lineTo(x, Math.max(padding, y));
        }
      });
      
      ctx.stroke();
    }

    // Draw labels
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '12px Inter, sans-serif';
    
    // Y-axis labels
    ctx.fillText('120', 5, padding + 5);
    ctx.fillText('90', 5, padding + chartHeight * 0.25 + 5);
    ctx.fillText('60', 5, padding + chartHeight * 0.5 + 5);
    ctx.fillText('30', 5, padding + chartHeight * 0.75 + 5);
    ctx.fillText('0', 5, height - padding + 5);

  }, [fps, cpuUsage]);

  return (
    <div className="bg-gray-900/50 border border-gray-700/50 rounded-xl p-4 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-300 text-sm font-medium uppercase tracking-wider">
          Performance Timeline
        </h3>
        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-blue-400"></div>
            <span className="text-gray-400">FPS</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-green-400"></div>
            <span className="text-gray-400">CPU %</span>
          </div>
        </div>
      </div>
      
      <canvas
        ref={canvasRef}
        width={400}
        height={200}
        className="w-full h-48"
      />
    </div>
  );
}
