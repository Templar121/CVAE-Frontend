import React from 'react';

interface ParameterInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
}

export default function ParameterInput({
  label,
  value,
  onChange,
  unit,
  min,
  max,
  step = 0.01,
}: ParameterInputProps) {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-semibold text-gray-700">
          {label}
        </label>
        {unit && (
          <span className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-600 font-medium">
            {unit}
          </span>
        )}
      </div>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        min={min}
        max={max}
        step={step}
        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:bg-gray-100 text-gray-900 font-medium"
      />
    </div>
  );
}
