import { useState, useMemo } from 'react';
import { PRESETS, HousePreset } from '../presets';
import { HouseConfig, Room, FurnitureItem } from '../types';

interface PresetBuilderProps {
  onSelect: (config: HouseConfig, rooms: Room[], furniture: FurnitureItem[]) => void;
  onBack: () => void;
}

// Check if furniture center is within a room's bounds
function isFurnitureInRoom(f: { x: number; y: number; width: number; height: number }, r: { x: number; y: number; width: number; height: number }): boolean {
  const fCx = f.x + f.width / 2;
  const fCy = f.y + f.height / 2;
  return fCx >= r.x && fCx <= r.x + r.width && fCy >= r.y && fCy <= r.y + r.height;
}

export default function PresetBuilder({ onSelect, onBack }: PresetBuilderProps) {
  const [selectedPreset, setSelectedPreset] = useState<HousePreset | null>(null);
  const [filter, setFilter] = useState<string>('All');
  const [enabledRooms, setEnabledRooms] = useState<Set<number>>(new Set());
  const [addDoors, setAddDoors] = useState(true);
  const [addAC, setAddAC] = useState(true);
  const [includeSecret, setIncludeSecret] = useState(true);

  const categories = ['All', ...Array.from(new Set(PRESETS.map(p => p.category)))];
  const filtered = filter === 'All' ? PRESETS : PRESETS.filter(p => p.category === filter);

  // Initialize enabled rooms when preset changes
  const handlePresetSelect = (preset: HousePreset) => {
    setSelectedPreset(preset);
    const allIndices = new Set(preset.rooms.map((_, i) => i));
    setEnabledRooms(allIndices);
    setIncludeSecret(true);
    setAddDoors(true);
    setAddAC(true);
  };

  const toggleRoom = (index: number) => {
    setEnabledRooms(prev => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const toggleAll = () => {
    if (!selectedPreset) return;
    if (enabledRooms.size === selectedPreset.rooms.length) {
      setEnabledRooms(new Set());
    } else {
      setEnabledRooms(new Set(selectedPreset.rooms.map((_, i) => i)));
    }
  };

  // Compute filtered rooms and furniture
  const filteredRooms = useMemo(() => {
    if (!selectedPreset) return [];
    return selectedPreset.rooms
      .map((r, i) => ({ ...r, originalIndex: i }))
      .filter(r => {
        if (r.isSecret && !includeSecret) return false;
        return enabledRooms.has(r.originalIndex);
      });
  }, [selectedPreset, enabledRooms, includeSecret]);

  const filteredFurniture = useMemo(() => {
    if (!selectedPreset) return [];
    const selectedRoomDefs = filteredRooms;
    return selectedPreset.furniture.filter(f => {
      // Always include doors if addDoors is on
      if (f.type === 'door') return addDoors;
      // Always include AC if addAC is on
      if (f.type === 'ac') return addAC;
      // Check if furniture belongs to any selected room
      return selectedRoomDefs.some(r => isFurnitureInRoom(f, r));
    });
  }, [selectedPreset, filteredRooms, addDoors, addAC]);

  const handleBuild = () => {
    if (!selectedPreset) return;
    const generateId = () => Math.random().toString(36).substring(2, 11);
    const rooms: Room[] = filteredRooms.map(r => ({
      name: r.name, x: r.x, y: r.y, width: r.width, height: r.height, color: r.color, isSecret: r.isSecret, id: generateId(),
    }));
    const furniture: FurnitureItem[] = filteredFurniture.map(f => ({ ...f, id: generateId() }));
    onSelect(selectedPreset.config, rooms, furniture);
  };

  // Mini preview
  const PresetPreview = ({ preset, size = 140, activeRooms }: { preset: HousePreset; size?: number; activeRooms?: Set<number> }) => {
    const scale = Math.min((size - 8) / preset.config.width, (size - 8) / preset.config.height);
    return (
      <div className="bg-slate-900/60 rounded-lg border border-white/10 relative overflow-hidden" style={{ width: size, height: size }}>
        <div style={{ position: 'relative', width: preset.config.width * scale, height: preset.config.height * scale, margin: 'auto', marginTop: (size - preset.config.height * scale) / 2 }}>
          {preset.rooms.map((room, i) => {
            const isActive = !activeRooms || activeRooms.has(i);
            const isSecret = room.isSecret;
            return (
              <div
                key={i}
                className="absolute rounded-sm border"
                style={{
                  left: room.x * scale,
                  top: room.y * scale,
                  width: room.width * scale,
                  height: room.height * scale,
                  backgroundColor: isActive ? (isSecret ? '#dc262650' : room.color + '40') : 'rgba(255,255,255,0.03)',
                  borderColor: isActive ? (isSecret ? '#dc262680' : room.color + '80') : 'rgba(255,255,255,0.05)',
                  borderWidth: 0.5,
                  opacity: isActive ? 1 : 0.3,
                }}
              />
            );
          })}
        </div>
      </div>
    );
  };

  const totalArea = useMemo(() => {
    if (!selectedPreset) return 0;
    return filteredRooms.reduce((acc, r) => acc + r.width * r.height, 0);
  }, [filteredRooms, selectedPreset]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 flex flex-col">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={onBack} className="text-white/70 hover:text-white transition-colors flex items-center gap-1">
            <span className="text-xl">←</span> Back
          </button>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-blue-500/30">
              🏗️
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-tight">Preset Builder</h1>
              <p className="text-blue-400 text-xs">Pick your rooms, add doors & AC, then build!</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        {/* Preset List */}
        <div className="flex-1 p-6 overflow-y-auto">
          {/* Category Filter */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  filter === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Preset Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(preset => (
              <button
                key={preset.id}
                onClick={() => handlePresetSelect(preset)}
                className={`text-left rounded-2xl border-2 p-4 transition-all hover:scale-[1.02] active:scale-[0.98] ${
                  selectedPreset?.id === preset.id
                    ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/20 ring-1 ring-blue-400/50'
                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                }`}
              >
                <div className="flex gap-4">
                  <PresetPreview preset={preset} size={120} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{preset.icon}</span>
                      <span className="text-white font-bold text-sm truncate">{preset.name}</span>
                    </div>
                    <p className="text-white/50 text-xs leading-relaxed mb-2 line-clamp-2">{preset.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      <span className="bg-blue-500/20 text-blue-300 text-[10px] px-2 py-0.5 rounded-full font-medium">{preset.config.width}×{preset.config.height} {preset.config.unit}</span>
                      <span className="bg-purple-500/20 text-purple-300 text-[10px] px-2 py-0.5 rounded-full font-medium">{preset.rooms.length} rooms</span>
                      <span className="bg-orange-500/20 text-orange-300 text-[10px] px-2 py-0.5 rounded-full font-medium">{preset.furniture.length} items</span>
                    </div>
                    {preset.hasSecretRoom && (
                      <div className="flex items-center gap-1 mt-1">
                        <span className="bg-red-500/20 text-red-300 text-[10px] px-2 py-0.5 rounded-full font-medium">🔒 Has Secret Room</span>
                      </div>
                    )}
                    <div className="flex gap-3 text-[10px] text-white/40 mt-1">
                      {preset.bedrooms > 0 && <span>🛏️ {preset.bedrooms} Bed{preset.bedrooms > 1 ? 's' : ''}</span>}
                      <span>🚿 {preset.bathrooms} Bath{preset.bathrooms > 1 ? 's' : ''}</span>
                      <span>❄️ AC</span>
                      <span>🚪 Doors</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Preset Detail Panel */}
        {selectedPreset && (
          <div className="w-[360px] bg-black/30 border-l border-white/10 overflow-y-auto shrink-0 flex flex-col">
            <div className="p-5 border-b border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-3xl">{selectedPreset.icon}</span>
                <div>
                  <h2 className="text-white font-bold text-lg">{selectedPreset.name}</h2>
                  <p className="text-white/40 text-xs">{selectedPreset.config.width}×{selectedPreset.config.height} {selectedPreset.config.unit}</p>
                </div>
              </div>
              <PresetPreview preset={selectedPreset} size={300} activeRooms={enabledRooms} />
            </div>

            {/* Room Selection */}
            <div className="p-5 border-b border-white/10">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold text-blue-300 uppercase tracking-wider">Select Rooms</h3>
                <button onClick={toggleAll} className="text-[10px] text-blue-400 hover:text-blue-300 font-semibold">
                  {enabledRooms.size === selectedPreset.rooms.length ? 'Deselect All' : 'Select All'}
                </button>
              </div>
              <div className="space-y-1 max-h-52 overflow-y-auto pr-1">
                {selectedPreset.rooms.map((room, i) => {
                  const isEnabled = enabledRooms.has(i);
                  const isSecret = room.isSecret;
                  // Check if room is required (secret rooms have their own toggle)
                  const isDisabled = isSecret;
                  return (
                    <label
                      key={i}
                      className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                        isEnabled ? 'bg-white/10' : 'bg-white/3 opacity-50'
                      } ${isSecret ? 'border border-red-500/30' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={isEnabled}
                        onChange={() => isSecret ? null : toggleRoom(i)}
                        disabled={isDisabled}
                        className="w-3.5 h-3.5 rounded accent-blue-500 shrink-0"
                      />
                      <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: isSecret ? '#dc2626' : room.color }}></div>
                      <span className={`text-xs flex-1 truncate ${isSecret ? 'text-red-300 font-semibold' : 'text-white/80'}`}>
                        {isSecret && '🔒 '}{room.name}
                      </span>
                      <span className="text-white/25 font-mono text-[10px]">{room.width}×{room.height}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Build Options */}
            <div className="p-5 border-b border-white/10">
              <h3 className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-3">Build Options</h3>
              <div className="space-y-2.5">
                {/* Doors */}
                <label className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-2.5 cursor-pointer hover:bg-white/10 transition-all">
                  <input
                    type="checkbox"
                    checked={addDoors}
                    onChange={e => setAddDoors(e.target.checked)}
                    className="w-4 h-4 rounded accent-green-500"
                  />
                  <div className="flex-1">
                    <div className="text-white text-xs font-semibold flex items-center gap-1.5">🚪 Add Doors</div>
                    <div className="text-white/40 text-[10px]">Place doors between rooms</div>
                  </div>
                  <span className="text-green-400 text-[10px] font-bold">
                    {selectedPreset.furniture.filter(f => f.type === 'door').length} doors
                  </span>
                </label>

                {/* AC */}
                <label className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-2.5 cursor-pointer hover:bg-white/10 transition-all">
                  <input
                    type="checkbox"
                    checked={addAC}
                    onChange={e => setAddAC(e.target.checked)}
                    className="w-4 h-4 rounded accent-cyan-500"
                  />
                  <div className="flex-1">
                    <div className="text-white text-xs font-semibold flex items-center gap-1.5">❄️ Air Conditioning</div>
                    <div className="text-white/40 text-[10px]">AC units in main rooms</div>
                  </div>
                  <span className="text-cyan-400 text-[10px] font-bold">
                    {selectedPreset.furniture.filter(f => f.type === 'ac').length} units
                  </span>
                </label>

                {/* Secret Room */}
                {selectedPreset.hasSecretRoom && (
                  <label className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2.5 cursor-pointer hover:bg-red-500/20 transition-all">
                    <input
                      type="checkbox"
                      checked={includeSecret}
                      onChange={e => {
                        setIncludeSecret(e.target.checked);
                        if (e.target.checked && selectedPreset.secretRoomIndex !== undefined) {
                          setEnabledRooms(prev => {
                            const next = new Set(prev);
                            next.add(selectedPreset.secretRoomIndex!);
                            return next;
                          });
                        } else if (selectedPreset.secretRoomIndex !== undefined) {
                          setEnabledRooms(prev => {
                            const next = new Set(prev);
                            next.delete(selectedPreset.secretRoomIndex!);
                            return next;
                          });
                        }
                      }}
                      className="w-4 h-4 rounded accent-red-500"
                    />
                    <div className="flex-1">
                      <div className="text-red-300 text-xs font-semibold flex items-center gap-1.5">🔒 Include Secret Room</div>
                      <div className="text-red-300/50 text-[10px]">Hidden room with secret entrance</div>
                    </div>
                  </label>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="p-5 border-b border-white/10">
              <h3 className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-3">Build Summary</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/5 rounded-xl p-2.5 text-center">
                  <div className="text-white font-bold text-sm">{filteredRooms.length}</div>
                  <div className="text-white/40 text-[10px]">Rooms</div>
                </div>
                <div className="bg-white/5 rounded-xl p-2.5 text-center">
                  <div className="text-white font-bold text-sm">{filteredFurniture.length}</div>
                  <div className="text-white/40 text-[10px]">Items</div>
                </div>
                <div className="bg-white/5 rounded-xl p-2.5 text-center">
                  <div className="text-white font-bold text-sm">{totalArea}</div>
                  <div className="text-white/40 text-[10px]">sq {selectedPreset.config.unit}</div>
                </div>
                <div className="bg-white/5 rounded-xl p-2.5 text-center">
                  <div className="text-white font-bold text-sm">
                    {Math.round((totalArea / (selectedPreset.config.width * selectedPreset.config.height)) * 100)}%
                  </div>
                  <div className="text-white/40 text-[10px]">Used Space</div>
                </div>
              </div>
              <div className="mt-2 flex gap-2 text-[10px]">
                {addDoors && <span className="bg-green-500/20 text-green-300 px-2 py-0.5 rounded-full">🚪 {filteredFurniture.filter(f => f.type === 'door').length} Doors</span>}
                {addAC && <span className="bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full">❄️ {filteredFurniture.filter(f => f.type === 'ac').length} AC</span>}
                {includeSecret && selectedPreset.hasSecretRoom && <span className="bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full">🔒 Secret</span>}
              </div>
            </div>

            {/* Features */}
            <div className="p-5 border-b border-white/10">
              <h3 className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">Features</h3>
              <div className="flex flex-wrap gap-1.5">
                {selectedPreset.features.map((f, i) => (
                  <span key={i} className="bg-green-500/20 text-green-300 text-[10px] px-2 py-1 rounded-full font-medium">
                    ✨ {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Build Button */}
            <div className="p-5 mt-auto">
              {filteredRooms.length === 0 ? (
                <div className="text-center">
                  <div className="text-white/30 text-sm mb-3">Select at least one room</div>
                  <div className="w-full bg-white/10 text-white/30 font-bold py-4 rounded-xl text-center text-lg">
                    🚫 No Rooms Selected
                  </div>
                </div>
              ) : (
                <>
                  <button
                    onClick={handleBuild}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 active:scale-[0.98]"
                  >
                    🚀 Build This House
                  </button>
                  <p className="text-white/30 text-xs text-center mt-2">
                    {filteredRooms.length} rooms • {filteredFurniture.length} items • {totalArea} sq {selectedPreset.config.unit}
                  </p>
                </>
              )}
              <p className="text-white/20 text-[10px] text-center mt-2">You can customize everything after building</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
