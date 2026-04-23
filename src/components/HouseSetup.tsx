import { useState } from 'react';
import { HouseConfig } from '../types';

interface HouseSetupProps {
  onComplete: (config: HouseConfig) => void;
  onOpenPresets: () => void;
}

export default function HouseSetup({ onComplete, onOpenPresets }: HouseSetupProps) {
  const [config, setConfig] = useState<HouseConfig>({
    width: 40,
    height: 30,
    unit: 'ft',
    name: 'My Dream House',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(config);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30">
              🏠
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold text-white tracking-tight">Builder</h1>
              <p className="text-blue-400 text-sm font-medium">Floor Plan Designer</p>
            </div>
          </div>
        </div>

        {/* Card */}
        <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-2">Design Your Dream House</h2>
          <p className="text-blue-300 mb-8">Enter your house dimensions to get started with your floor plan.</p>

          {/* House Name */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-blue-200 mb-2">
              📝 Project Name
            </label>
            <input
              type="text"
              value={config.name}
              onChange={(e) => setConfig({ ...config, name: e.target.value })}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="My Dream House"
            />
          </div>

          {/* Unit Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-blue-200 mb-2">
              📏 Measurement Unit
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfig({ ...config, unit: 'ft' })}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  config.unit === 'ft'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-white/10 text-blue-300 hover:bg-white/20'
                }`}
              >
                Feet (ft)
              </button>
              <button
                type="button"
                onClick={() => setConfig({ ...config, unit: 'm' })}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  config.unit === 'm'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-white/10 text-blue-300 hover:bg-white/20'
                }`}
              >
                Meters (m)
              </button>
            </div>
          </div>

          {/* Dimensions */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div>
              <label className="block text-sm font-semibold text-blue-200 mb-2">
                ↔️ Width ({config.unit})
              </label>
              <input
                type="number"
                min={10}
                max={200}
                value={config.width}
                onChange={(e) => setConfig({ ...config, width: Math.max(10, Math.min(200, parseInt(e.target.value) || 10)) })}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-center text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <input
                type="range"
                min={10}
                max={200}
                value={config.width}
                onChange={(e) => setConfig({ ...config, width: parseInt(e.target.value) })}
                className="w-full mt-2 accent-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-blue-200 mb-2">
                ↕️ Height ({config.unit})
              </label>
              <input
                type="number"
                min={10}
                max={200}
                value={config.height}
                onChange={(e) => setConfig({ ...config, height: Math.max(10, Math.min(200, parseInt(e.target.value) || 10)) })}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-center text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <input
                type="range"
                min={10}
                max={200}
                value={config.height}
                onChange={(e) => setConfig({ ...config, height: parseInt(e.target.value) })}
                className="w-full mt-2 accent-blue-500"
              />
            </div>
          </div>

          {/* Preview */}
          <div className="mb-8 bg-white/5 rounded-2xl p-4 border border-white/10">
            <h3 className="text-sm font-semibold text-blue-300 mb-3">📐 Preview</h3>
            <div className="flex items-center justify-center">
              <div
                className="border-2 border-dashed border-blue-400/50 rounded-lg flex items-center justify-center bg-blue-500/10"
                style={{
                  width: `${Math.min(300, config.width * 3)}px`,
                  height: `${Math.min(200, config.height * 3)}px`,
                  maxWidth: '100%',
                }}
              >
                <div className="text-center">
                  <div className="text-white font-bold text-lg">{config.width} × {config.height} {config.unit}</div>
                  <div className="text-blue-300 text-sm">{config.width * config.height} sq {config.unit}²</div>
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 active:scale-[0.98]"
          >
            🚀 Start Designing
          </button>

          {/* Preset Builder Button */}
          <div className="relative mt-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-slate-900 px-4 text-white/30">or choose a preset</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenPresets}
            className="w-full mt-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg shadow-amber-600/30 hover:shadow-amber-500/40 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span className="text-2xl">🏗️</span>
            <span>Preset Builder</span>
            <span className="text-amber-200 text-xs font-normal ml-1">8 templates</span>
          </button>
        </form>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          {[
            { icon: '🚪', title: 'Add Rooms' },
            { icon: '🛋️', title: 'Place Furniture' },
            { icon: '📞', title: 'Call Engineer' },
          ].map((f, i) => (
            <div key={i} className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
              <div className="text-2xl mb-1">{f.icon}</div>
              <div className="text-xs text-blue-300">{f.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
