'use client';

import { motion } from 'framer-motion';

export function GlobalMap() {
  // Sample global nodes data
  const nodes = [
    { id: 'us-east', x: 20, y: 30, status: 'active', latency: 45 },
    { id: 'us-west', x: 15, y: 35, status: 'active', latency: 52 },
    { id: 'eu-west', x: 50, y: 25, status: 'active', latency: 38 },
    { id: 'eu-central', x: 55, y: 30, status: 'warning', latency: 78 },
    { id: 'asia-pacific', x: 75, y: 40, status: 'active', latency: 65 },
    { id: 'asia-southeast', x: 70, y: 50, status: 'active', latency: 58 },
    { id: 'australia', x: 80, y: 60, status: 'active', latency: 89 },
    { id: 'south-america', x: 25, y: 60, status: 'active', latency: 95 },
  ];

  const getNodeColor = (status: string) => {
    switch (status) {
      case 'active': return '#2291DD';
      case 'warning': return '#F59E0B';
      case 'error': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getNodeSize = (latency: number) => {
    if (latency < 50) return 8;
    if (latency < 80) return 6;
    return 4;
  };

  return (
    <div className="relative w-full h-64 bg-bg-space/30 rounded-lg overflow-hidden">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        className="absolute inset-0"
      >
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.1" className="text-primary/10" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Connection lines */}
        {nodes.map((node, index) => {
          const nextNode = nodes[(index + 1) % nodes.length];
          return (
            <motion.line
              key={`line-${node.id}`}
              x1={node.x}
              y1={node.y}
              x2={nextNode.x}
              y2={nextNode.y}
              stroke="currentColor"
              strokeWidth="0.3"
              className="text-primary/20"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: index * 0.1 }}
            />
          );
        })}
        
        {/* Nodes */}
        {nodes.map((node, index) => (
          <motion.g
            key={node.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={getNodeSize(node.latency)}
              fill={getNodeColor(node.status)}
              className="drop-shadow-lg"
            >
              <motion.animate
                attributeName="r"
                values={`${getNodeSize(node.latency)};${getNodeSize(node.latency) + 2};${getNodeSize(node.latency)}`}
                dur="2s"
                repeatCount="indefinite"
              />
            </circle>
            
            {/* Pulse effect for active nodes */}
            {node.status === 'active' && (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={getNodeSize(node.latency) + 3}
                fill="none"
                stroke={getNodeColor(node.status)}
                strokeWidth="0.5"
                opacity={0.6}
                initial={{ scale: 0, opacity: 0.6 }}
                animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.g>
        ))}
      </svg>
      
      {/* Legend */}
      <div className="absolute bottom-2 left-2 text-xs text-text-muted">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span>Active</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <span>Warning</span>
          </div>
        </div>
      </div>
    </div>
  );
}