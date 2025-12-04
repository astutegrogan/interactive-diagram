import React, { useState } from 'react';
import { Plane, Shield, Mail, Headphones, Wrench, Truck, Cloud, CreditCard, RotateCw, RefreshCw } from 'lucide-react';

const INITIAL_SEGMENTS = [
  { id: 1, label: 'Travel & Insurance', subLabel: '(Financial Services)', color: '#1e293b', icon: 'travel' },
  { id: 2, label: 'Agentforce', subLabel: '(Service)', color: '#1e293b', icon: 'agent' },
  { id: 3, label: 'Field Service', subLabel: '(Roadside)', color: '#1e293b', icon: 'field' },
  { id: 4, label: 'Revenue Cloud', subLabel: '(Memberships)', color: '#1e293b', icon: 'revenue' },
  { id: 5, label: 'Data Cloud', subLabel: '', color: '#1e293b', icon: 'data' },
  { id: 6, label: 'Revenue Cloud', subLabel: '(Memberships)', color: '#1e293b', icon: 'revenue2' },
];

// Helper to calculate SVG path for an arc
const describeArc = (x, y, innerRadius, outerRadius, startAngle, endAngle) => {
  const start = polarToCartesian(x, y, outerRadius, endAngle);
  const end = polarToCartesian(x, y, outerRadius, startAngle);
  const start2 = polarToCartesian(x, y, innerRadius, endAngle);
  const end2 = polarToCartesian(x, y, innerRadius, startAngle);

  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    "M", start.x, start.y,
    "A", outerRadius, outerRadius, 0, largeArcFlag, 0, end.x, end.y,
    "L", end2.x, end2.y,
    "A", innerRadius, innerRadius, 0, largeArcFlag, 1, start2.x, start2.y,
    "Z"
  ].join(" ");
};

const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: centerX + (radius * Math.cos(angleInRadians)),
    y: centerY + (radius * Math.sin(angleInRadians))
  };
};

// Component to render individual icons based on string key
const IconRenderer = ({ type, className }) => {
  switch (type) {
    case 'travel': return <div className="flex gap-1"><Plane className={className} /><Shield className={className} /><Mail className={className} /></div>;
    case 'agent': return <Headphones className={className} />;
    case 'field': return <div className="flex gap-1"><Wrench className={className} /><RotateCw className={className} /></div>; // Using RotateCw as gear-like
    case 'revenue': return <div className="flex gap-1"><Truck className={className} /><CreditCard className={className} /></div>;
    case 'data': return <Cloud className={className} />;
    case 'revenue2': return <div className="flex gap-1"><Plane className={className} /><Shield className={className} /></div>;
    default: return <div />;
  }
};

export default function InteractiveDiagram() {
  const [segments, setSegments] = useState(INITIAL_SEGMENTS);
  const [activeIndex, setActiveIndex] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // Configuration for the diagram geometry
  const size = 600;
  const center = size / 2;
  const outerRadius = 250;
  const innerRadius = 130;
  const gap = 2; // Gap between segments in degrees

  const totalSegments = segments.length;
  const degreesPerSegment = 360 / totalSegments;

  const handleSegmentClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
    setEditMode(true);
  };

  const updateSegment = (index, field, value) => {
    const newSegments = [...segments];
    newSegments[index] = { ...newSegments[index], [field]: value };
    setSegments(newSegments);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-900 text-slate-100 p-4 font-sans">
      
      {/* LEFT PANEL: Diagram */}
      <div className="flex-1 flex flex-col items-center justify-center relative min-h-[500px]">
        <h2 className="text-xl text-cyan-400 mb-4 font-bold tracking-wider uppercase">Interactive Diagram Builder</h2>
        
        <svg 
          width="100%" 
          height="100%" 
          viewBox={`0 0 ${size} ${size}`} 
          className="max-w-[600px] max-h-[600px] drop-shadow-2xl transition-all duration-500"
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Connectors/Arrows Ring (Decorative) */}
          <circle cx={center} cy={center} r={innerRadius - 10} fill="none" stroke="#334155" strokeWidth="2" />
          
          {segments.map((segment, index) => {
            const startAngle = (index * degreesPerSegment) + gap / 2;
            const endAngle = ((index + 1) * degreesPerSegment) - gap / 2;
            const isActive = activeIndex === index;

            // Calculate label position (center of arc)
            const labelRadius = innerRadius + (outerRadius - innerRadius) / 2;
            const midAngle = startAngle + (degreesPerSegment - gap) / 2;
            const labelPos = polarToCartesian(center, center, labelRadius, midAngle);
            const iconPos = polarToCartesian(center, center, labelRadius - 30, midAngle);

            // Pop-out effect calculation
            const popDistance = isActive ? 20 : 0;
            const popX = Math.cos((midAngle - 90) * Math.PI / 180) * popDistance;
            const popY = Math.sin((midAngle - 90) * Math.PI / 180) * popDistance;

            return (
              <g 
                key={segment.id} 
                onClick={() => handleSegmentClick(index)}
                style={{ transform: `translate(${popX}px, ${popY}px)`, transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
                className="cursor-pointer hover:opacity-90"
              >
                <path
                  d={describeArc(center, center, innerRadius, outerRadius, startAngle, endAngle)}
                  fill="transparent"
                  stroke={isActive ? "#22d3ee" : "#38bdf8"} // Cyan stroke
                  strokeWidth="3"
                  className="transition-colors duration-300"
                />
                <path
                   d={describeArc(center, center, innerRadius + 2, outerRadius - 2, startAngle, endAngle)}
                   fill={isActive ? "#1e3a8a" : "rgba(30, 41, 59, 0.8)"} // Dark fill
                   className="transition-colors duration-300"
                />

                {/* Content inside wedge */}
                <foreignObject 
                  x={labelPos.x - 60} 
                  y={labelPos.y - 40} 
                  width="120" 
                  height="80"
                  className="pointer-events-none"
                >
                  <div className={`flex flex-col items-center justify-center h-full text-center transition-transform duration-300 ${isActive ? 'scale-110' : ''}`}>
                    <div className="text-cyan-400 mb-1">
                      <IconRenderer type={segment.icon} className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-bold text-white leading-tight drop-shadow-md">{segment.label}</div>
                    <div className="text-[10px] text-slate-300 leading-tight mt-1">{segment.subLabel}</div>
                  </div>
                </foreignObject>
              </g>
            );
          })}

          {/* Center Circle */}
          <g>
            <circle cx={center} cy={center} r={innerRadius - 25} fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
            <foreignObject x={center - 60} y={center - 40} width="120" height="80">
              <div className="flex flex-col items-center justify-center h-full text-center">
                <h1 className="text-xl font-bold text-white">AAA</h1>
                <h2 className="text-lg font-semibold text-white">Member</h2>
                <div className="mt-1 bg-white rounded-full px-1">
                   <span className="text-[10px] text-black font-bold tracking-tighter">AAA</span>
                </div>
              </div>
            </foreignObject>
            
            {/* Arrows in the center gap */}
            {[0, 60, 120, 180, 240, 300].map(angle => (
                 <g key={angle} transform={`rotate(${angle} ${center} ${center})`}>
                    <path 
                        d={`M ${center} ${center - innerRadius + 18} l -4 6 h 8 z`} 
                        fill="#64748b" 
                    />
                 </g>
            ))}
          </g>
        </svg>

        <p className="text-slate-400 mt-6 text-sm">Click a section to edit its text</p>
      </div>

      {/* RIGHT PANEL: Editor */}
      <div className="w-full lg:w-96 bg-slate-800 p-6 shadow-xl border-l border-slate-700 overflow-y-auto">
        <div className="mb-6 pb-6 border-b border-slate-700">
           <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
             <RefreshCw className="w-4 h-4 text-cyan-400"/> 
             Editor
           </h3>
           <p className="text-sm text-slate-400">
             {activeIndex !== null 
               ? "Editing selected section." 
               : "Select a section on the diagram to edit text."}
           </p>
        </div>

        <div className="space-y-4">
          {segments.map((segment, index) => (
            <div 
              key={segment.id} 
              className={`p-4 rounded-lg border transition-all duration-200 ${
                activeIndex === index 
                  ? 'bg-slate-700 border-cyan-400 ring-1 ring-cyan-400/50' 
                  : 'bg-slate-800 border-slate-700 hover:border-slate-600'
              }`}
              onClick={() => handleSegmentClick(index)}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-cyan-500 uppercase">Section {index + 1}</span>
                {activeIndex === index && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>}
              </div>
              
              <div className="space-y-3">
                <div>
                    <label className="block text-xs text-slate-400 mb-1">Main Label</label>
                    <input
                        type="text"
                        value={segment.label}
                        onChange={(e) => updateSegment(index, 'label', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                </div>
                <div>
                    <label className="block text-xs text-slate-400 mb-1">Sub Label</label>
                    <input
                        type="text"
                        value={segment.subLabel}
                        onChange={(e) => updateSegment(index, 'subLabel', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 pt-6 border-t border-slate-700">
            <button 
                onClick={() => {
                    const canvas = document.querySelector('svg');
                    const svgData = new XMLSerializer().serializeToString(canvas);
                    const blob = new Blob([svgData], {type: "image/svg+xml;charset=utf-8"});
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = "diagram.svg";
                    document.body.appendChild(link);
                    link.click();
                }}
                className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded font-medium transition-colors flex items-center justify-center gap-2"
            >
                Download SVG
            </button>
            <p className="text-xs text-center text-slate-500 mt-2">
                Import the SVG into PowerPoint to keep shapes editable!
            </p>
        </div>
      </div>
    </div>
  );
}

