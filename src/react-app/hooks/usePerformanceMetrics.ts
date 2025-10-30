import { useState, useEffect, useRef } from 'react';

interface PerformanceMetrics {
  fps: number;
  cpuUsage: number;
  memoryUsage: number;
  gpuRenderer: string;
  gpuVendor: string;
  cpuTemperature: number;
  gpuTemperature: number;
  fanSpeed: number;
  powerConsumption: {
    cpu: number;
    gpu: number;
    total: number;
  };
  diskUsage: {
    read: number;
    write: number;
  };
  diskTemperature: number;
  systemUptime: number;
}

export function usePerformanceMetrics() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 0,
    cpuUsage: 0,
    memoryUsage: 0,
    gpuRenderer: 'Unknown',
    gpuVendor: 'Unknown',
    cpuTemperature: 0,
    gpuTemperature: 0,
    fanSpeed: 0,
    powerConsumption: {
      cpu: 0,
      gpu: 0,
      total: 0,
    },
    diskUsage: {
      read: 0,
      write: 0,
    },
    diskTemperature: 0,
    systemUptime: 0,
  });

  const frameCountRef = useRef(0);
  const lastTimeRef = useRef<number>(performance.now());
  const rafIdRef = useRef<number | undefined>(undefined);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    // Get GPU information
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl');
    
    if (gl) {
      try {
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        if (debugInfo) {
          const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
          const vendor = gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
          
          setMetrics(prev => ({
            ...prev,
            gpuRenderer: renderer || 'WebGL Supported',
            gpuVendor: vendor || 'Unknown Vendor',
          }));
        } else {
          setMetrics(prev => ({
            ...prev,
            gpuRenderer: 'WebGL Supported',
            gpuVendor: 'Unknown Vendor',
          }));
        }
      } catch (error) {
        setMetrics(prev => ({
          ...prev,
          gpuRenderer: 'WebGL Supported',
          gpuVendor: 'Unknown Vendor',
        }));
      }
    } else {
      setMetrics(prev => ({
        ...prev,
        gpuRenderer: 'WebGL Not Supported',
        gpuVendor: 'Unknown',
      }));
    }

    const measurePerformance = () => {
      const now = performance.now();
      frameCountRef.current++;

      // Calculate FPS every second
      if (now - lastTimeRef.current >= 1000) {
        const fps = Math.round((frameCountRef.current * 1000) / (now - lastTimeRef.current));
        
        // Simulate CPU usage based on frame timing and performance
        const frameDelta = now - lastTimeRef.current;
        const targetFrameTime = 1000 / 60; // 60 FPS target
        const cpuUsage = Math.min(100, Math.max(0, (frameDelta - targetFrameTime) / targetFrameTime * 100));

        // Get memory usage if available
        const memoryInfo = (performance as any).memory;
        const memoryUsage = memoryInfo ? 
          Math.round((memoryInfo.usedJSHeapSize / memoryInfo.totalJSHeapSize) * 100) : 0;

        // Simulate hardware metrics (in real implementation, these would come from system APIs)
        const baseCpuTemp = 35 + (cpuUsage / 100) * 30; // 35-65°C based on usage
        const cpuTemperature = Math.round(baseCpuTemp + Math.sin(now / 10000) * 5);
        
        const baseGpuTemp = 40 + (fps > 60 ? 25 : fps > 30 ? 15 : 5); // GPU temp based on performance
        const gpuTemperature = Math.round(baseGpuTemp + Math.cos(now / 12000) * 8);
        
        const baseFanSpeed = 800 + Math.max(cpuTemperature - 40, gpuTemperature - 45) * 20;
        const fanSpeed = Math.round(baseFanSpeed + Math.sin(now / 8000) * 200);
        
        // Power consumption simulation
        const cpuPower = Math.round(15 + (cpuUsage / 100) * 50); // 15-65W
        const gpuPower = Math.round(20 + (fps > 60 ? 80 : fps > 30 ? 40 : 10)); // 20-100W based on performance
        const totalPower = cpuPower + gpuPower + Math.round(50 + Math.random() * 20); // Add system overhead
        
        // Disk usage simulation (MB/s)
        const diskRead = Math.round(Math.random() * 150 + Math.sin(now / 5000) * 50);
        const diskWrite = Math.round(Math.random() * 100 + Math.cos(now / 7000) * 30);
        
        // Disk temperature (usually correlates with usage)
        const diskTemp = Math.round(32 + (diskRead + diskWrite) / 20 + Math.sin(now / 15000) * 3);
        
        // System uptime in seconds
        const uptime = Math.floor((Date.now() - startTimeRef.current) / 1000);

        setMetrics(prev => ({
          ...prev,
          fps,
          cpuUsage: Math.round(cpuUsage),
          memoryUsage,
          cpuTemperature,
          gpuTemperature,
          fanSpeed,
          powerConsumption: {
            cpu: cpuPower,
            gpu: gpuPower,
            total: totalPower,
          },
          diskUsage: {
            read: diskRead,
            write: diskWrite,
          },
          diskTemperature: diskTemp,
          systemUptime: uptime,
        }));

        frameCountRef.current = 0;
        lastTimeRef.current = now;
      }

      rafIdRef.current = requestAnimationFrame(measurePerformance);
    };

    rafIdRef.current = requestAnimationFrame(measurePerformance);

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  return metrics;
}
