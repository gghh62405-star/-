import React from 'react';
import { type Point } from '../services/geometry';

interface VertexControlProps {
  label: string;
  vertexChar: string;
  point: Point;
  onPointChange: (newPoint: Point) => void;
}

const VertexControl: React.FC<VertexControlProps> = ({ label, vertexChar, point, onPointChange }) => {
  const [lon, lat] = point;

  const handleLonChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onPointChange([parseFloat(e.target.value), lat]);
  };

  const handleLatChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onPointChange([lon, parseFloat(e.target.value)]);
  };

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg text-amber-400 flex items-center">
        <span className="bg-fuchsia-500 rounded-full w-6 h-6 flex items-center justify-center text-white font-bold ml-2">{vertexChar}</span>
        {label}
      </h3>
      <div>
        <div className="flex justify-between items-center text-sm mb-1">
          <label htmlFor={`${label}-lon`}>خط الطول</label>
          <span className="font-mono text-amber-300 bg-slate-700 px-2 py-0.5 rounded">{lon.toFixed(1)}°</span>
        </div>
        <input
          id={`${label}-lon`}
          type="range"
          min="-180"
          max="180"
          step="0.5"
          value={lon}
          onChange={handleLonChange}
          className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-amber-500"
        />
      </div>
      <div>
        <div className="flex justify-between items-center text-sm mb-1">
          <label htmlFor={`${label}-lat`}>خط العرض</label>
          <span className="font-mono text-amber-300 bg-slate-700 px-2 py-0.5 rounded">{lat.toFixed(1)}°</span>
        </div>
        <input
          id={`${label}-lat`}
          type="range"
          min="-90"
          max="90"
          step="0.5"
          value={lat}
          onChange={handleLatChange}
          className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-amber-500"
        />
      </div>
    </div>
  );
};


interface ControlsProps {
  points: { A: Point; B: Point; C: Point };
  onPointChange: (vertex: 'A' | 'B' | 'C', newPoint: Point) => void;
  angles: { angleA: number; angleB: number; angleC: number; sum: number; };
}

const Controls: React.FC<ControlsProps> = ({ points, onPointChange, angles }) => {
  const angleData = [
    { label: 'الزاوية أ', value: angles.angleA },
    { label: 'الزاوية ب', value: angles.angleB },
    { label: 'الزاوية ج', value: angles.angleC },
  ];

  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl shadow-2xl space-y-6 h-full flex flex-col justify-between ring-1 ring-slate-700">
      <div className="space-y-6">
        <VertexControl label="الرأس أ" vertexChar="أ" point={points.A} onPointChange={(p) => onPointChange('A', p)} />
        <VertexControl label="الرأس ب" vertexChar="ب" point={points.B} onPointChange={(p) => onPointChange('B', p)} />
        <VertexControl label="الرأس ج" vertexChar="ج" point={points.C} onPointChange={(p) => onPointChange('C', p)} />
      </div>
      
      <div className="mt-6 pt-6 border-t border-slate-700 space-y-2">
        {angleData.map(angle => (
          <div key={angle.label} className="flex justify-between items-center text-lg">
            <span className="text-gray-400">{angle.label}</span>
            <span className="font-mono text-gray-200">{angle.value.toFixed(2)}°</span>
          </div>
        ))}
        <div className="flex justify-between items-center text-2xl font-bold pt-2">
          <span className="text-amber-400">مجموع الزوايا</span>
          <span className="font-mono text-amber-400 bg-amber-900/50 px-3 py-1 rounded-md">{angles.sum.toFixed(2)}°</span>
        </div>
      </div>
    </div>
  );
};

export default Controls;