import { Monitor, Cpu, Zap, HardDrive, Thermometer, Fan, Battery, Clock, Activity } from 'lucide-react';
import { usePerformanceMetrics } from '@/react-app/hooks/usePerformanceMetrics';
import MetricCard from '@/react-app/components/MetricCard';
import PerformanceChart from '@/react-app/components/PerformanceChart';
import PerformanceChatbot from '@/react-app/components/PerformanceChatbot';
import { useEffect } from 'react';

export default function Home() {
  const metrics = usePerformanceMetrics();

  useEffect(() => {
    // Load Inter font
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent mb-4">
            MetricDash
          </h1>
          <p className="text-gray-400 text-lg md:text-xl">
            Real-time performance monitoring dashboard
          </p>
        </div>

        {/* Performance Metrics Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Performance Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="Frame Rate"
              value={metrics.fps}
              unit="FPS"
              icon={<Monitor className="w-6 h-6" />}
              color="blue"
              subtitle="Frames per second"
            />

            <MetricCard
              title="CPU Usage"
              value={metrics.cpuUsage}
              unit="%"
              icon={<Cpu className="w-6 h-6" />}
              color="green"
              subtitle="Processor utilization"
            />

            <MetricCard
              title="Memory"
              value={metrics.memoryUsage}
              unit="%"
              icon={<HardDrive className="w-6 h-6" />}
              color="purple"
              subtitle="Heap memory usage"
            />

            <MetricCard
              title="Performance"
              value={metrics.fps > 50 ? 'Excellent' : metrics.fps > 30 ? 'Good' : 'Poor'}
              icon={<Zap className="w-6 h-6" />}
              color="yellow"
              subtitle="Overall system status"
            />
          </div>
        </div>

        {/* Temperature & Cooling Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Temperature & Cooling</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <MetricCard
              title="CPU Temperature"
              value={metrics.cpuTemperature}
              unit="°C"
              icon={<Thermometer className="w-6 h-6" />}
              color="blue"
              subtitle="Processor temperature"
            />

            <MetricCard
              title="GPU Temperature"
              value={metrics.gpuTemperature}
              unit="°C"
              icon={<Thermometer className="w-6 h-6" />}
              color="purple"
              subtitle="Graphics card temperature"
            />

            <MetricCard
              title="Fan Speed"
              value={metrics.fanSpeed}
              unit="RPM"
              icon={<Fan className="w-6 h-6" />}
              color="green"
              subtitle="Cooling fan rotation"
            />
          </div>
        </div>

        {/* Power & Storage Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Power & Storage</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="CPU Power"
              value={metrics.powerConsumption.cpu}
              unit="W"
              icon={<Battery className="w-6 h-6" />}
              color="yellow"
              subtitle="Processor power draw"
            />

            <MetricCard
              title="GPU Power"
              value={metrics.powerConsumption.gpu}
              unit="W"
              icon={<Battery className="w-6 h-6" />}
              color="purple"
              subtitle="Graphics power draw"
            />

            <MetricCard
              title="Total Power"
              value={metrics.powerConsumption.total}
              unit="W"
              icon={<Zap className="w-6 h-6" />}
              color="blue"
              subtitle="System power consumption"
            />

            <MetricCard
              title="Disk Temp"
              value={metrics.diskTemperature}
              unit="°C"
              icon={<Thermometer className="w-6 h-6" />}
              color="green"
              subtitle="Storage temperature"
            />
          </div>
        </div>

        {/* Disk & System Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Disk & System</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <MetricCard
              title="Disk Read"
              value={metrics.diskUsage.read}
              unit="MB/s"
              icon={<Activity className="w-6 h-6" />}
              color="blue"
              subtitle="Storage read speed"
            />

            <MetricCard
              title="Disk Write"
              value={metrics.diskUsage.write}
              unit="MB/s"
              icon={<Activity className="w-6 h-6" />}
              color="green"
              subtitle="Storage write speed"
            />

            <MetricCard
              title="System Uptime"
              value={`${Math.floor(metrics.systemUptime / 3600)}h ${Math.floor((metrics.systemUptime % 3600) / 60)}m`}
              icon={<Clock className="w-6 h-6" />}
              color="purple"
              subtitle="Time since boot"
            />
          </div>
        </div>

        {/* Performance Chart */}
        <div className="mb-8">
          <PerformanceChart fps={metrics.fps} cpuUsage={metrics.cpuUsage} />
        </div>

        {/* GPU Information */}
        <div className="bg-gray-900/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm">
          <h3 className="text-gray-300 text-sm font-medium uppercase tracking-wider mb-4">
            Graphics Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-gray-400 text-xs uppercase tracking-wider mb-2">Renderer</h4>
              <p className="text-white font-medium">
                {metrics.gpuRenderer}
              </p>
            </div>
            
            <div>
              <h4 className="text-gray-400 text-xs uppercase tracking-wider mb-2">Vendor</h4>
              <p className="text-white font-medium">
                {metrics.gpuVendor}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Monitoring {metrics.fps > 0 ? 'active' : 'initializing'} • Real-time performance metrics
          </p>
        </div>
      </div>

      {/* Performance Chatbot */}
      <PerformanceChatbot
        fps={metrics.fps}
        cpuUsage={metrics.cpuUsage}
        memoryUsage={metrics.memoryUsage}
        gpuRenderer={metrics.gpuRenderer}
        cpuTemperature={metrics.cpuTemperature}
        gpuTemperature={metrics.gpuTemperature}
        fanSpeed={metrics.fanSpeed}
        powerConsumption={metrics.powerConsumption}
        diskUsage={metrics.diskUsage}
        diskTemperature={metrics.diskTemperature}
      />
    </div>
  );
}
