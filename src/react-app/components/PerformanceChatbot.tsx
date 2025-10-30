import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, AlertTriangle, CheckCircle, Bot } from 'lucide-react';

interface ChatMessage {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  message: string;
  timestamp: Date;
  suggestions?: string[];
}

interface PerformanceChatbotProps {
  fps: number;
  cpuUsage: number;
  memoryUsage: number;
  gpuRenderer: string;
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
}

export default function PerformanceChatbot({ 
  fps, 
  cpuUsage, 
  memoryUsage, 
  gpuRenderer, 
  cpuTemperature, 
  gpuTemperature, 
  fanSpeed, 
  powerConsumption, 
  diskUsage, 
  diskTemperature 
}: PerformanceChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEnabled, setIsEnabled] = useState(() => {
    const saved = localStorage.getItem('chatbot-enabled');
    return saved !== null ? saved === 'true' : true;
  });
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [lastAlertTime, setLastAlertTime] = useState<{ [key: string]: number }>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const alertCooldown = 10000; // 10 seconds cooldown between similar alerts

  // Save enabled state to localStorage
  useEffect(() => {
    localStorage.setItem('chatbot-enabled', isEnabled.toString());
  }, [isEnabled]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (type: ChatMessage['type'], message: string, suggestions?: string[], alertKey?: string) => {
    if (!isEnabled) return; // Don't add messages if disabled
    
    const now = Date.now();
    
    // Check cooldown for repeated alerts
    if (alertKey && lastAlertTime[alertKey] && now - lastAlertTime[alertKey] < alertCooldown) {
      return;
    }

    const newMessage: ChatMessage = {
      id: `${Date.now()}-${Math.random()}`,
      type,
      message,
      timestamp: new Date(),
      suggestions,
    };

    setMessages(prev => [...prev, newMessage]);

    if (alertKey) {
      setLastAlertTime(prev => ({ ...prev, [alertKey]: now }));
    }

    // Auto-open chatbot for warnings and errors
    if (type === 'warning' || type === 'error') {
      setIsOpen(true);
    }
  };

  useEffect(() => {
    // Initialize with welcome message
    if (messages.length === 0 && isEnabled) {
      addMessage('info', 'Hello! I\'m your performance assistant. I\'ll monitor your system and let you know if I detect any issues.');
    }
  }, [isEnabled]);

  useEffect(() => {
    if (!isEnabled) return; // Don't monitor if disabled
    
    // Analyze FPS performance
    if (fps > 0) {
      if (fps < 30) {
        addMessage(
          'error',
          `Critical: Very low frame rate detected (${fps} FPS). Your system is experiencing severe performance issues.`,
          [
            'Close unnecessary browser tabs and applications',
            'Reduce browser zoom level',
            'Disable browser extensions temporarily',
            'Check for background processes consuming CPU',
            'Consider updating your graphics drivers'
          ],
          'low-fps'
        );
      } else if (fps < 45) {
        addMessage(
          'warning',
          `Warning: Below optimal frame rate (${fps} FPS). Performance could be improved.`,
          [
            'Close unused browser tabs',
            'Check CPU usage in Task Manager',
            'Ensure adequate system cooling',
            'Consider closing resource-heavy applications'
          ],
          'suboptimal-fps'
        );
      } else if (fps >= 60 && Math.random() < 0.1) { // Occasionally praise good performance
        addMessage(
          'success',
          `Excellent! Your system is running smoothly at ${fps} FPS.`,
          undefined,
          'good-performance'
        );
      }
    }

    // Analyze CPU usage
    if (cpuUsage > 80) {
      addMessage(
        'error',
        `Alert: High CPU usage detected (${cpuUsage}%). Your processor is under heavy load.`,
        [
          'Check Task Manager for high-CPU processes',
          'Close unnecessary applications',
          'Restart browser if it\'s consuming high CPU',
          'Ensure proper system ventilation',
          'Consider upgrading hardware if consistently high'
        ],
        'high-cpu'
      );
    } else if (cpuUsage > 60) {
      addMessage(
        'warning',
        `Notice: Elevated CPU usage (${cpuUsage}%). Monitor for potential performance impact.`,
        [
          'Monitor running applications',
          'Close unused browser tabs',
          'Check for background updates or scans'
        ],
        'elevated-cpu'
      );
    }

    // Analyze memory usage
    if (memoryUsage > 90) {
      addMessage(
        'error',
        `Critical: Very high memory usage (${memoryUsage}%). System may become unstable.`,
        [
          'Close unnecessary browser tabs immediately',
          'Restart your browser to free memory',
          'Close memory-intensive applications',
          'Check for memory leaks in running applications',
          'Consider adding more RAM if this persists'
        ],
        'critical-memory'
      );
    } else if (memoryUsage > 75) {
      addMessage(
        'warning',
        `Warning: High memory usage (${memoryUsage}%). Consider freeing up some memory.`,
        [
          'Close unused browser tabs',
          'Clear browser cache',
          'Close unnecessary applications',
          'Restart browser if memory usage is climbing'
        ],
        'high-memory'
      );
    }

    // Analyze temperatures
    if (cpuTemperature > 80) {
      addMessage(
        'error',
        `Critical: CPU temperature is very high (${cpuTemperature}°C). Risk of thermal throttling or damage.`,
        [
          'Check CPU cooler mounting and thermal paste',
          'Clean dust from CPU heatsink and fans',
          'Ensure case has adequate airflow',
          'Reduce CPU workload temporarily',
          'Check if CPU fan is functioning properly',
          'Consider upgrading CPU cooling solution'
        ],
        'high-cpu-temp'
      );
    } else if (cpuTemperature > 70) {
      addMessage(
        'warning',
        `Warning: CPU temperature is elevated (${cpuTemperature}°C). Monitor for thermal issues.`,
        [
          'Check case ventilation and airflow',
          'Clean dust from CPU cooler',
          'Monitor CPU usage and close heavy applications',
          'Ensure CPU fan is running at proper speed'
        ],
        'elevated-cpu-temp'
      );
    }

    if (gpuTemperature > 85) {
      addMessage(
        'error',
        `Critical: GPU temperature is very high (${gpuTemperature}°C). Risk of thermal throttling.`,
        [
          'Increase GPU fan speed if possible',
          'Improve case airflow around graphics card',
          'Clean dust from GPU heatsink and fans',
          'Reduce graphics settings or workload',
          'Check GPU thermal paste if card is old',
          'Ensure GPU fans are functioning'
        ],
        'high-gpu-temp'
      );
    } else if (gpuTemperature > 75) {
      addMessage(
        'warning',
        `Warning: GPU temperature is elevated (${gpuTemperature}°C). Monitor graphics performance.`,
        [
          'Check GPU fan curves and increase if needed',
          'Improve case ventilation',
          'Reduce graphics settings slightly',
          'Clean dust from GPU fans'
        ],
        'elevated-gpu-temp'
      );
    }

    // Analyze disk temperature
    if (diskTemperature > 55) {
      addMessage(
        'warning',
        `Warning: Disk temperature is high (${diskTemperature}°C). This may affect performance and lifespan.`,
        [
          'Improve case airflow around storage drives',
          'Check for excessive disk usage',
          'Consider adding case fans near storage area',
          'Monitor disk health using SMART tools',
          'Reduce continuous heavy disk operations'
        ],
        'high-disk-temp'
      );
    }

    // Analyze fan speed
    if (fanSpeed < 500 && (cpuTemperature > 60 || gpuTemperature > 65)) {
      addMessage(
        'warning',
        `Warning: Fan speed seems low (${fanSpeed} RPM) despite elevated temperatures.`,
        [
          'Check if system fans are connected properly',
          'Verify fan curves in BIOS or system software',
          'Clean dust from fan blades',
          'Check for fan bearing issues or failures',
          'Consider manual fan speed adjustment'
        ],
        'low-fan-speed'
      );
    } else if (fanSpeed > 3000) {
      addMessage(
        'info',
        `Notice: Fans running at high speed (${fanSpeed} RPM). System is working hard to cool components.`,
        [
          'Check component temperatures',
          'Verify system is not under excessive load',
          'Clean dust from system to improve cooling efficiency'
        ],
        'high-fan-speed'
      );
    }

    // Analyze power consumption
    if (powerConsumption.total > 400) {
      addMessage(
        'info',
        `Notice: High system power consumption (${powerConsumption.total}W). Monitor for efficiency.`,
        [
          'Check if system is under heavy workload',
          'Consider power-saving modes when not gaming',
          'Monitor individual component power draw',
          'Ensure PSU can handle the load safely'
        ],
        'high-power'
      );
    }

    // Analyze disk usage
    if (diskUsage.read > 200 || diskUsage.write > 150) {
      addMessage(
        'info',
        `Notice: High disk activity (Read: ${diskUsage.read}MB/s, Write: ${diskUsage.write}MB/s).`,
        [
          'Check for background processes accessing disk',
          'Monitor disk usage in Task Manager',
          'Consider using SSD for better performance',
          'Check for disk defragmentation needs (HDD only)'
        ],
        'high-disk-usage'
      );
    }

    // Analyze GPU issues
    if (gpuRenderer.includes('Software') || gpuRenderer.includes('Microsoft Basic')) {
      addMessage(
        'warning',
        'Notice: Software rendering detected. Hardware acceleration may be disabled.',
        [
          'Enable hardware acceleration in browser settings',
          'Update graphics drivers',
          'Check if GPU is properly connected',
          'Restart browser after enabling hardware acceleration'
        ],
        'software-rendering'
      );
    } else if (gpuRenderer.includes('Unknown') || gpuRenderer === 'WebGL Not Supported') {
      addMessage(
        'error',
        'Alert: WebGL not supported or GPU not detected. Graphics performance will be severely limited.',
        [
          'Update your graphics drivers',
          'Enable WebGL in browser settings',
          'Check if graphics card is properly installed',
          'Try a different browser',
          'Ensure browser is up to date'
        ],
        'webgl-issues'
      );
    }
  }, [fps, cpuUsage, memoryUsage, gpuRenderer, cpuTemperature, gpuTemperature, fanSpeed, powerConsumption, diskUsage, diskTemperature, isEnabled]);

  const getMessageIcon = (type: ChatMessage['type']) => {
    switch (type) {
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-red-400" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      default:
        return <Bot className="w-4 h-4 text-blue-400" />;
    }
  };

  const getMessageColors = (type: ChatMessage['type']) => {
    switch (type) {
      case 'error':
        return 'border-red-500/30 bg-red-500/10';
      case 'warning':
        return 'border-yellow-500/30 bg-yellow-500/10';
      case 'success':
        return 'border-green-500/30 bg-green-500/10';
      default:
        return 'border-blue-500/30 bg-blue-500/10';
    }
  };

  const hasUnreadAlerts = isEnabled && messages.some(msg => 
    (msg.type === 'warning' || msg.type === 'error') && 
    Date.now() - msg.timestamp.getTime() < 30000 // Recent alerts within 30 seconds
  );

  const toggleEnabled = () => {
    setIsEnabled(prev => !prev);
    if (!isEnabled) {
      // Re-add welcome message when enabling
      setMessages([]);
      addMessage('info', 'Hello! I\'m your performance assistant. I\'ll monitor your system and let you know if I detect any issues.');
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300
          ${isOpen ? 'bg-gray-800 border-gray-600' : 'bg-blue-600 hover:bg-blue-500 border-blue-500'}
          border backdrop-blur-sm hover:scale-110
          ${hasUnreadAlerts && !isOpen ? 'animate-pulse' : ''}
        `}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <div className="relative">
            <MessageCircle className="w-6 h-6 text-white" />
            {hasUnreadAlerts && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
            )}
          </div>
        )}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-96 max-w-[calc(100vw-3rem)] h-96 bg-gray-900/95 border border-gray-700 rounded-xl shadow-2xl backdrop-blur-sm">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5 text-blue-400" />
              <h3 className="text-white font-medium">Performance Assistant</h3>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={toggleEnabled}
                className={`
                  relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                  ${isEnabled ? 'bg-blue-600' : 'bg-gray-600'}
                `}
                aria-label="Toggle monitoring"
              >
                <span
                  className={`
                    inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                    ${isEnabled ? 'translate-x-6' : 'translate-x-1'}
                  `}
                />
              </button>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${isEnabled ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`}></div>
                <span className="text-xs text-gray-400">{isEnabled ? 'Active' : 'Paused'}</span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 h-80">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`p-3 rounded-lg border ${getMessageColors(message.type)} backdrop-blur-sm`}
              >
                <div className="flex items-start space-x-2">
                  {getMessageIcon(message.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm leading-relaxed">
                      {message.message}
                    </p>
                    
                    {message.suggestions && (
                      <div className="mt-2 space-y-1">
                        <p className="text-gray-400 text-xs font-medium">Suggestions:</p>
                        <ul className="text-xs text-gray-300 space-y-1">
                          {message.suggestions.map((suggestion, index) => (
                            <li key={index} className="flex items-start space-x-1">
                              <span className="text-gray-500 mt-0.5">•</span>
                              <span>{suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    <p className="text-gray-500 text-xs mt-2">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
      )}
    </>
  );
}
