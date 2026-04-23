import { useState, useRef, useCallback, useEffect } from 'react';
import { HouseConfig, Room, FurnitureItem, ROOM_COLORS, FURNITURE_TEMPLATES } from '../types';
import { PRESETS, HousePreset } from '../presets';
import CallModal from './CallModal';

interface FloorPlanEditorProps {
  config: HouseConfig;
  onBack: () => void;
  initialRooms?: Room[];
  initialFurniture?: FurnitureItem[];
}

type Mode = 'select' | 'add-room' | 'add-furniture' | 'pan';

interface DragState {
  type: 'room' | 'furniture' | 'creating';
  id: string;
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
  origX: number;
  origY: number;
  origW?: number;
  origH?: number;
}

export default function FloorPlanEditor({ config, onBack, initialRooms, initialFurniture }: FloorPlanEditorProps) {
  const [rooms, setRooms] = useState<Room[]>(initialRooms || []);
  const [furniture, setFurniture] = useState<FurnitureItem[]>(initialFurniture || []);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [selectedFurnitureId, setSelectedFurnitureId] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>('select');
  const [selectedRoomType, setSelectedRoomType] = useState(0);
  const [selectedFurnitureType, setSelectedFurnitureType] = useState(0);
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [zoom, setZoom] = useState(1);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showFurniturePanel, setShowFurniturePanel] = useState(true);
  const [showRoomPanel, setShowRoomPanel] = useState(true);
  const [notification, setNotification] = useState<string | null>(null);
  const [showPresetModal, setShowPresetModal] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const [creatingRoom, setCreatingRoom] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  const cellSize = 20 * zoom;

  const notify = useCallback((msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const generateId = () => Math.random().toString(36).substring(2, 11);

  const snapToGrid = (val: number) => Math.round(val);

  // Get grid coordinates from mouse event
  const getGridPos = useCallback((e: React.MouseEvent) => {
    if (!canvasRef.current) return { gx: 0, gy: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    const scrollLeft = canvasRef.current.scrollLeft;
    const scrollTop = canvasRef.current.scrollTop;
    const gx = snapToGrid((e.clientX - rect.left + scrollLeft) / cellSize);
    const gy = snapToGrid((e.clientY - rect.top + scrollTop) / cellSize);
    return { gx: Math.max(0, Math.min(config.width, gx)), gy: Math.max(0, Math.min(config.height, gy)) };
  }, [cellSize, config]);

  // Mouse handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return;
    const { gx, gy } = getGridPos(e);

    if (mode === 'add-room') {
      setCreatingRoom({ x: gx, y: gy, w: 0, h: 0 });
      setDragState({ type: 'creating', id: '', startX: gx, startY: gy, offsetX: 0, offsetY: 0, origX: gx, origY: gy, origW: 0, origH: 0 });
      return;
    }

    if (mode === 'add-furniture') {
      const template = FURNITURE_TEMPLATES[selectedFurnitureType];
      const newItem: FurnitureItem = {
        id: generateId(),
        type: template.type,
        name: template.name,
        icon: template.icon,
        x: gx,
        y: gy,
        width: template.defaultWidth,
        height: template.defaultHeight,
        rotation: 0,
        roomId: null,
      };
      setFurniture(prev => [...prev, newItem]);
      setSelectedFurnitureId(newItem.id);
      setMode('select');
      notify(`Placed ${template.name}`);
      return;
    }

    // Select mode - check if clicking on furniture or room
    // Check furniture first (top layer)
    for (let i = furniture.length - 1; i >= 0; i--) {
      const f = furniture[i];
      if (gx >= f.x && gx <= f.x + f.width && gy >= f.y && gy <= f.y + f.height) {
        setSelectedFurnitureId(f.id);
        setSelectedRoomId(null);
        setDragState({ type: 'furniture', id: f.id, startX: gx, startY: gy, offsetX: gx - f.x, offsetY: gy - f.y, origX: f.x, origY: f.y });
        return;
      }
    }

    // Check rooms
    for (let i = rooms.length - 1; i >= 0; i--) {
      const r = rooms[i];
      if (gx >= r.x && gx <= r.x + r.width && gy >= r.y && gy <= r.y + r.height) {
        setSelectedRoomId(r.id);
        setSelectedFurnitureId(null);
        setDragState({ type: 'room', id: r.id, startX: gx, startY: gy, offsetX: gx - r.x, offsetY: gy - r.y, origX: r.x, origY: r.y });
        return;
      }
    }

    // Clicked empty space
    setSelectedRoomId(null);
    setSelectedFurnitureId(null);
  }, [mode, getGridPos, selectedFurnitureType, furniture, rooms]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragState) return;
    const { gx, gy } = getGridPos(e);

    if (dragState.type === 'creating' && creatingRoom) {
      const x = Math.min(dragState.origX, gx);
      const y = Math.min(dragState.origY, gy);
      const w = Math.abs(gx - dragState.origX);
      const h = Math.abs(gy - dragState.origY);
      setCreatingRoom({ x, y, w, h });
      return;
    }

    if (dragState.type === 'furniture') {
      setFurniture(prev => prev.map(f =>
        f.id === dragState.id
          ? { ...f, x: snapToGrid(gx - dragState.offsetX), y: snapToGrid(gy - dragState.offsetY) }
          : f
      ));
      return;
    }

    if (dragState.type === 'room') {
      setRooms(prev => prev.map(r =>
        r.id === dragState.id
          ? { ...r, x: snapToGrid(gx - dragState.offsetX), y: snapToGrid(gy - dragState.offsetY) }
          : r
      ));
      return;
    }
  }, [dragState, getGridPos, creatingRoom]);

  const handleMouseUp = useCallback(() => {
    if (dragState?.type === 'creating' && creatingRoom) {
      if (creatingRoom.w >= 2 && creatingRoom.h >= 2) {
        const roomInfo = ROOM_COLORS[selectedRoomType];
        const newRoom: Room = {
          id: generateId(),
          name: roomInfo.name,
          x: creatingRoom.x,
          y: creatingRoom.y,
          width: creatingRoom.w,
          height: creatingRoom.h,
          color: roomInfo.color,
        };
        setRooms(prev => [...prev, newRoom]);
        setSelectedRoomId(newRoom.id);
        setMode('select');
        notify(`Created ${roomInfo.name} (${creatingRoom.w}×${creatingRoom.h} ${config.unit})`);
      }
      setCreatingRoom(null);
    }
    setDragState(null);
  }, [dragState, creatingRoom, selectedRoomType, config.unit, notify]);

  // Delete selected
  const deleteSelected = useCallback(() => {
    if (selectedFurnitureId) {
      setFurniture(prev => prev.filter(f => f.id !== selectedFurnitureId));
      setSelectedFurnitureId(null);
      notify('Furniture removed');
    } else if (selectedRoomId) {
      setRooms(prev => prev.filter(r => r.id !== selectedRoomId));
      setFurniture(prev => prev.filter(f => f.roomId !== selectedRoomId));
      setSelectedRoomId(null);
      notify('Room removed');
    }
  }, [selectedFurnitureId, selectedRoomId, notify]);

  // Rotate furniture
  const rotateFurniture = useCallback(() => {
    if (!selectedFurnitureId) return;
    setFurniture(prev => prev.map(f =>
      f.id === selectedFurnitureId
        ? { ...f, rotation: (f.rotation + 90) % 360, width: f.height, height: f.width }
        : f
    ));
    notify('Rotated 90°');
  }, [selectedFurnitureId, notify]);

  // Clear all
  const clearAll = useCallback(() => {
    setRooms([]);
    setFurniture([]);
    setSelectedRoomId(null);
    setSelectedFurnitureId(null);
    notify('Floor plan cleared');
  }, [notify]);

  // Save design
  const saveDesign = useCallback(() => {
    const design = { config, rooms, furniture, savedAt: new Date().toISOString() };
    localStorage.setItem('builder-design', JSON.stringify(design));
    notify('✅ Design saved successfully!');
  }, [config, rooms, furniture, notify]);

  // Load design
  const loadDesign = useCallback(() => {
    const saved = localStorage.getItem('builder-design');
    if (saved) {
      const design = JSON.parse(saved);
      setRooms(design.rooms || []);
      setFurniture(design.furniture || []);
      notify('✅ Design loaded!');
    } else {
      notify('No saved design found');
    }
  }, [notify]);

  // Load preset
  const loadPreset = useCallback((preset: HousePreset) => {
    const generateId = () => Math.random().toString(36).substring(2, 11);
    const newRooms: Room[] = preset.rooms.map(r => ({ ...r, id: generateId() }));
    const newFurniture: FurnitureItem[] = preset.furniture.map(f => ({ ...f, id: generateId() }));
    setRooms(newRooms);
    setFurniture(newFurniture);
    setSelectedRoomId(null);
    setSelectedFurnitureId(null);
    setShowPresetModal(false);
    notify(`🏗️ Loaded "${preset.name}" preset!`);
  }, [notify]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        deleteSelected();
      } else if (e.key === 'r' || e.key === 'R') {
        rotateFurniture();
      } else if (e.key === 'Escape') {
        setMode('select');
        setSelectedRoomId(null);
        setSelectedFurnitureId(null);
      } else if (e.key === '+' || e.key === '=') {
        setZoom(z => Math.min(3, z + 0.1));
      } else if (e.key === '-') {
        setZoom(z => Math.max(0.3, z - 0.1));
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [deleteSelected, rotateFurniture]);

  // Welcome notification for preset loads
  useEffect(() => {
    if (initialRooms && initialRooms.length > 0) {
      notify(`🏗️ Preset loaded with ${initialRooms.length} rooms and ${initialFurniture?.length || 0} furniture items!`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);
  const selectedFurn = furniture.find(f => f.id === selectedFurnitureId);

  return (
    <div className="h-screen flex flex-col bg-slate-900 overflow-hidden">
      {/* Notification */}
      {notification && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-blue-600/30 font-medium animate-bounce">
          {notification}
        </div>
      )}

      {/* Top Bar */}
      <div className="bg-slate-800/90 backdrop-blur border-b border-white/10 px-4 py-2 flex items-center gap-3 shrink-0">
        <button onClick={onBack} className="text-white/70 hover:text-white transition-colors text-sm flex items-center gap-1">
          ← Back
        </button>
        <div className="w-px h-6 bg-white/20"></div>
        <div className="flex items-center gap-2">
          <span className="text-lg">🏠</span>
          <div>
            <div className="text-white font-bold text-sm leading-tight">{config.name}</div>
            <div className="text-blue-400 text-xs">{config.width}×{config.height} {config.unit} • {rooms.length} rooms • {furniture.length} items</div>
          </div>
        </div>

        <div className="flex-1"></div>

        {/* Toolbar Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setMode('select')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${mode === 'select' ? 'bg-blue-600 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
          >
            🔲 Select
          </button>
          <button
            onClick={() => { setMode('add-room'); setShowRoomPanel(true); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${mode === 'add-room' ? 'bg-purple-600 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
          >
            🚪 Add Room
          </button>
          <button
            onClick={() => { setMode('add-furniture'); setShowFurniturePanel(true); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${mode === 'add-furniture' ? 'bg-orange-600 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
          >
            🛋️ Add Furniture
          </button>

          <div className="w-px h-6 bg-white/20 mx-1"></div>

          <button onClick={deleteSelected} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-600/20 text-red-400 hover:bg-red-600/30 transition-all">
            🗑️ Delete
          </button>
          <button onClick={rotateFurniture} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 text-white/70 hover:bg-white/20 transition-all">
            🔄 Rotate
          </button>

          <div className="w-px h-6 bg-white/20 mx-1"></div>

          <button onClick={() => setZoom(z => Math.min(3, z + 0.2))} className="px-2 py-1.5 rounded-lg text-xs bg-white/10 text-white/70 hover:bg-white/20 transition-all">➕</button>
          <span className="text-white/50 text-xs min-w-[3rem] text-center">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(z => Math.max(0.3, z - 0.2))} className="px-2 py-1.5 rounded-lg text-xs bg-white/10 text-white/70 hover:bg-white/20 transition-all">➖</button>

          <div className="w-px h-6 bg-white/20 mx-1"></div>

          <button onClick={saveDesign} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-green-600/20 text-green-400 hover:bg-green-600/30 transition-all">💾 Save</button>
          <button onClick={loadDesign} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 text-white/70 hover:bg-white/20 transition-all">📂 Load</button>
          <button onClick={clearAll} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 text-white/70 hover:bg-white/20 transition-all">🧹 Clear</button>
          <button onClick={() => setShowPresetModal(true)} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-600/30 text-amber-300 hover:bg-amber-600/40 transition-all">🏗️ Presets</button>

          <div className="w-px h-6 bg-white/20 mx-1"></div>

          <button
            onClick={() => setShowCallModal(true)}
            className="px-4 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-600/20 hover:shadow-green-500/30 transition-all animate-pulse"
          >
            📞 Call Engineer
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Rooms */}
        <div className={`${showRoomPanel ? 'w-56' : 'w-10'} bg-slate-800/50 border-r border-white/10 flex flex-col shrink-0 transition-all duration-300`}>
          <button onClick={() => setShowRoomPanel(!showRoomPanel)} className="p-2 text-white/70 hover:text-white text-xs font-semibold border-b border-white/10">
            {showRoomPanel ? '◀ Rooms' : '▶'}
          </button>
          {showRoomPanel && (
            <div className="p-3 overflow-y-auto flex-1">
              <h3 className="text-xs font-bold text-blue-300 mb-3 uppercase tracking-wider">Room Types</h3>
              <div className="space-y-1.5">
                {ROOM_COLORS.map((room, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedRoomType(i);
                      setMode('add-room');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 ${
                      selectedRoomType === i && mode === 'add-room'
                        ? 'bg-white/20 text-white ring-1 ring-white/30'
                        : 'bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    <div className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: room.color }}></div>
                    {room.name}
                  </button>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <h3 className="text-xs font-bold text-blue-300 mb-3 uppercase tracking-wider">Your Rooms</h3>
                {rooms.length === 0 ? (
                  <p className="text-white/30 text-xs text-center py-4">No rooms yet.<br />Click on canvas to add!</p>
                ) : (
                  <div className="space-y-1.5">
                    {rooms.map(room => (
                      <div
                        key={room.id}
                        onClick={() => setSelectedRoomId(room.id)}
                        className={`px-3 py-2 rounded-lg text-xs cursor-pointer transition-all ${
                          selectedRoomId === room.id
                            ? 'bg-white/20 text-white ring-1 ring-white/30'
                            : 'bg-white/5 text-white/70 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: room.color }}></div>
                          <span className="font-medium">{room.name}</span>
                        </div>
                        <div className="text-white/40 mt-0.5">{room.width}×{room.height} {config.unit}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Canvas */}
        <div
          ref={canvasRef}
          className="flex-1 overflow-auto relative bg-slate-950"
          style={{ cursor: mode === 'add-room' ? 'crosshair' : mode === 'add-furniture' ? 'copy' : 'default' }}
        >
          <div
            className="relative"
            style={{
              width: config.width * cellSize,
              height: config.height * cellSize,
              minWidth: '100%',
              minHeight: '100%',
              margin: 'auto',
              position: 'relative',
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Grid */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              {Array.from({ length: config.width + 1 }, (_, i) => (
                <line key={`v${i}`} x1={i * cellSize} y1={0} x2={i * cellSize} y2={config.height * cellSize} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              ))}
              {Array.from({ length: config.height + 1 }, (_, i) => (
                <line key={`h${i}`} x1={0} y1={i * cellSize} x2={config.width * cellSize} y2={i * cellSize} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              ))}
              {/* Major grid lines every 5 units */}
              {Array.from({ length: Math.floor(config.width / 5) + 1 }, (_, i) => (
                <line key={`mv${i}`} x1={i * 5 * cellSize} y1={0} x2={i * 5 * cellSize} y2={config.height * cellSize} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              ))}
              {Array.from({ length: Math.floor(config.height / 5) + 1 }, (_, i) => (
                <line key={`mh${i}`} x1={0} y1={i * 5 * cellSize} x2={config.width * cellSize} y2={i * 5 * cellSize} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              ))}
            </svg>

            {/* Dimension labels */}
            <div className="absolute pointer-events-none" style={{ zIndex: 1, top: -22, left: 0, width: config.width * cellSize }}>
              <div className="flex justify-between text-[10px] text-white/30 font-mono">
                <span>0</span>
                <span>{Math.round(config.width / 2)} {config.unit}</span>
                <span>{config.width} {config.unit}</span>
              </div>
            </div>

            {/* Rooms */}
            {rooms.map(room => (
              <div
                key={room.id}
                className={`absolute rounded-lg border-2 transition-shadow flex flex-col items-center justify-center overflow-hidden ${(room as any).isSecret ? 'border-dashed' : ''} ${selectedRoomId === room.id ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 z-10' : ''}`}
                style={{
                  left: room.x * cellSize,
                  top: room.y * cellSize,
                  width: room.width * cellSize,
                  height: room.height * cellSize,
                  backgroundColor: (room as any).isSecret ? 'rgba(220,38,38,0.15)' : room.color + '30',
                  borderColor: (room as any).isSecret ? 'rgba(220,38,38,0.6)' : room.color + (selectedRoomId === room.id ? 'ff' : '80'),
                  zIndex: selectedRoomId === room.id ? 10 : 1,
                }}
              >
                <div className="text-white font-bold text-sm text-center px-2 py-1 rounded-lg flex items-center gap-1" style={{ backgroundColor: (room as any).isSecret ? 'rgba(220,38,38,0.4)' : room.color + '60' }}>
                  {(room as any).isSecret && <span>🔒</span>}
                  {room.name}
                </div>
                <div className="text-white/50 text-[10px] mt-1">{room.width}×{room.height}</div>
                {(room as any).isSecret && <div className="text-red-400/60 text-[8px] mt-0.5">SECRET</div>}
                <div className="absolute inset-0 rounded-lg border border-white/10 pointer-events-none"></div>
              </div>
            ))}

            {/* Creating room preview */}
            {creatingRoom && creatingRoom.w > 0 && creatingRoom.h > 0 && (
              <div
                className="absolute rounded-lg border-2 border-dashed border-purple-400 bg-purple-500/20 flex items-center justify-center z-20 pointer-events-none"
                style={{
                  left: creatingRoom.x * cellSize,
                  top: creatingRoom.y * cellSize,
                  width: creatingRoom.w * cellSize,
                  height: creatingRoom.h * cellSize,
                }}
              >
                <div className="text-purple-300 font-bold text-sm bg-purple-900/60 px-2 py-1 rounded">
                  {creatingRoom.w}×{creatingRoom.h}
                </div>
              </div>
            )}

            {/* Furniture */}
            {furniture.map(item => (
              <div
                key={item.id}
                className={`absolute rounded-md border-2 flex flex-col items-center justify-center cursor-move transition-shadow ${selectedFurnitureId === item.id ? 'ring-2 ring-yellow-400 ring-offset-1 ring-offset-slate-950 z-20' : 'z-5'}`}
                style={{
                  left: item.x * cellSize,
                  top: item.y * cellSize,
                  width: item.width * cellSize,
                  height: item.height * cellSize,
                  backgroundColor: 'rgba(251, 191, 36, 0.2)',
                  borderColor: selectedFurnitureId === item.id ? '#facc15' : 'rgba(251, 191, 36, 0.5)',
                  transform: `rotate(${item.rotation}deg)`,
                }}
              >
                <span className="text-lg leading-none">{item.icon}</span>
                <span className="text-[8px] text-yellow-300/80 font-medium mt-0.5 truncate max-w-full px-0.5">{item.name}</span>
              </div>
            ))}

            {/* Add mode indicator */}
            {mode === 'add-room' && (
              <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold z-30 pointer-events-none shadow-lg">
                🚪 Click and drag to create a {ROOM_COLORS[selectedRoomType].name}
              </div>
            )}
            {mode === 'add-furniture' && (
              <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold z-30 pointer-events-none shadow-lg">
                🛋️ Click to place {FURNITURE_TEMPLATES[selectedFurnitureType].name}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Furniture */}
        <div className={`${showFurniturePanel ? 'w-56' : 'w-10'} bg-slate-800/50 border-l border-white/10 flex flex-col shrink-0 transition-all duration-300`}>
          <button onClick={() => setShowFurniturePanel(!showFurniturePanel)} className="p-2 text-white/70 hover:text-white text-xs font-semibold border-b border-white/10">
            {showFurniturePanel ? 'Furniture ▶' : '◀'}
          </button>
          {showFurniturePanel && (
            <div className="p-3 overflow-y-auto flex-1">
              <h3 className="text-xs font-bold text-blue-300 mb-3 uppercase tracking-wider">Furniture</h3>
              <div className="grid grid-cols-2 gap-1.5">
                {FURNITURE_TEMPLATES.map((tmpl, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedFurnitureType(i);
                      setMode('add-furniture');
                    }}
                    className={`p-2 rounded-lg text-center transition-all ${
                      selectedFurnitureType === i && mode === 'add-furniture'
                        ? 'bg-orange-600/30 ring-1 ring-orange-500'
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-xl leading-none">{tmpl.icon}</div>
                    <div className="text-[9px] text-white/60 mt-1 leading-tight">{tmpl.name}</div>
                  </button>
                ))}
              </div>

              {/* Properties Panel */}
              {(selectedRoom || selectedFurn) && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <h3 className="text-xs font-bold text-blue-300 mb-3 uppercase tracking-wider">Properties</h3>
                  {selectedFurn && (
                    <div className="space-y-2">
                      <div className="bg-white/5 rounded-lg p-3">
                        <div className="text-lg text-center mb-1">{selectedFurn.icon}</div>
                        <div className="text-white font-semibold text-sm text-center">{selectedFurn.name}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-white/5 rounded-lg p-2">
                          <div className="text-white/40">X</div>
                          <div className="text-white font-mono">{selectedFurn.x} {config.unit}</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-2">
                          <div className="text-white/40">Y</div>
                          <div className="text-white font-mono">{selectedFurn.y} {config.unit}</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-2">
                          <div className="text-white/40">Width</div>
                          <div className="text-white font-mono">{selectedFurn.width} {config.unit}</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-2">
                          <div className="text-white/40">Height</div>
                          <div className="text-white font-mono">{selectedFurn.height} {config.unit}</div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-2 text-xs">
                        <div className="text-white/40">Rotation</div>
                        <div className="text-white font-mono">{selectedFurn.rotation}°</div>
                      </div>
                      <div className="flex gap-1.5">
                        <button onClick={rotateFurniture} className="flex-1 bg-blue-600/20 text-blue-400 py-2 rounded-lg text-xs font-semibold hover:bg-blue-600/30 transition-all">
                          🔄 Rotate
                        </button>
                        <button onClick={deleteSelected} className="flex-1 bg-red-600/20 text-red-400 py-2 rounded-lg text-xs font-semibold hover:bg-red-600/30 transition-all">
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  )}
                  {selectedRoom && !selectedFurn && (
                    <div className="space-y-2">
                      <div className="bg-white/5 rounded-lg p-3" style={{ borderLeft: `3px solid ${selectedRoom.color}` }}>
                        <div className="text-white font-semibold text-sm">{selectedRoom.name}</div>
                        <div className="text-white/40 text-xs">{selectedRoom.width}×{selectedRoom.height} {config.unit}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-white/5 rounded-lg p-2">
                          <div className="text-white/40">Position</div>
                          <div className="text-white font-mono">({selectedRoom.x}, {selectedRoom.y})</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-2">
                          <div className="text-white/40">Area</div>
                          <div className="text-white font-mono">{selectedRoom.width * selectedRoom.height} sq {config.unit}</div>
                        </div>
                      </div>

                      {/* Resize controls */}
                      <div className="space-y-1.5">
                        <label className="text-white/40 text-xs">Width ({config.unit})</label>
                        <input
                          type="range"
                          min={2}
                          max={config.width}
                          value={selectedRoom.width}
                          onChange={(e) => {
                            setRooms(prev => prev.map(r => r.id === selectedRoom.id ? { ...r, width: parseInt(e.target.value) } : r));
                          }}
                          className="w-full accent-blue-500"
                        />
                        <label className="text-white/40 text-xs">Height ({config.unit})</label>
                        <input
                          type="range"
                          min={2}
                          max={config.height}
                          value={selectedRoom.height}
                          onChange={(e) => {
                            setRooms(prev => prev.map(r => r.id === selectedRoom.id ? { ...r, height: parseInt(e.target.value) } : r));
                          }}
                          className="w-full accent-blue-500"
                        />
                      </div>

                      <div className="bg-white/5 rounded-lg p-2 text-xs">
                        <div className="text-white/40 mb-1">Room Name</div>
                        <input
                          type="text"
                          value={selectedRoom.name}
                          onChange={(e) => {
                            setRooms(prev => prev.map(r => r.id === selectedRoom.id ? { ...r, name: e.target.value } : r));
                          }}
                          className="w-full bg-white/10 border border-white/20 rounded px-2 py-1 text-white text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      <button onClick={deleteSelected} className="w-full bg-red-600/20 text-red-400 py-2 rounded-lg text-xs font-semibold hover:bg-red-600/30 transition-all">
                        🗑️ Delete Room
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Quick Stats */}
              <div className="mt-4 pt-4 border-t border-white/10">
                <h3 className="text-xs font-bold text-blue-300 mb-3 uppercase tracking-wider">Statistics</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/40">Total Area</span>
                    <span className="text-white font-mono">{config.width * config.height} sq {config.unit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Rooms</span>
                    <span className="text-white font-mono">{rooms.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Furniture</span>
                    <span className="text-white font-mono">{furniture.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Room Area</span>
                    <span className="text-white font-mono">{rooms.reduce((acc, r) => acc + r.width * r.height, 0)} sq {config.unit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Used</span>
                    <span className="text-white font-mono">{Math.round((rooms.reduce((acc, r) => acc + r.width * r.height, 0) / (config.width * config.height)) * 100)}%</span>
                  </div>
                </div>
              </div>

              {/* Keyboard Shortcuts */}
              <div className="mt-4 pt-4 border-t border-white/10">
                <h3 className="text-xs font-bold text-blue-300 mb-3 uppercase tracking-wider">Shortcuts</h3>
                <div className="space-y-1 text-[10px] text-white/40">
                  <div className="flex justify-between"><span>Delete item</span><kbd className="bg-white/10 px-1.5 py-0.5 rounded text-white/60">Del</kbd></div>
                  <div className="flex justify-between"><span>Rotate</span><kbd className="bg-white/10 px-1.5 py-0.5 rounded text-white/60">R</kbd></div>
                  <div className="flex justify-between"><span>Cancel</span><kbd className="bg-white/10 px-1.5 py-0.5 rounded text-white/60">Esc</kbd></div>
                  <div className="flex justify-between"><span>Zoom in/out</span><kbd className="bg-white/10 px-1.5 py-0.5 rounded text-white/60">+/-</kbd></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-slate-800/90 border-t border-white/10 px-4 py-1.5 flex items-center justify-between text-xs shrink-0">
        <div className="flex items-center gap-4 text-white/40">
          <span>Mode: <span className="text-white/70 font-semibold capitalize">{mode === 'add-room' ? 'Add Room' : mode === 'add-furniture' ? 'Add Furniture' : mode}</span></span>
          <span>Zoom: {Math.round(zoom * 100)}%</span>
          <span>Grid: {config.width}×{config.height} {config.unit}</span>
        </div>
        <div className="flex items-center gap-4 text-white/40">
          <span>🏠 Builder v1.0</span>
        </div>
      </div>

      {/* Call Modal */}
      <CallModal isOpen={showCallModal} onClose={() => setShowCallModal(false)} />

      {/* Preset Modal */}
      {showPresetModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowPresetModal(false)}>
          <div className="bg-slate-800 rounded-2xl border border-white/20 shadow-2xl max-w-4xl w-full max-h-[85vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🏗️</span>
                <div>
                  <h2 className="text-white font-bold text-lg">Load a Preset Template</h2>
                  <p className="text-white/50 text-sm">Choose a preset to auto-build your floor plan</p>
                </div>
              </div>
              <button onClick={() => setShowPresetModal(false)} className="text-white/50 hover:text-white text-2xl leading-none">&times;</button>
            </div>
            <div className="p-5 overflow-y-auto max-h-[calc(85vh-80px)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {PRESETS.map(preset => {
                  const scale = 2.5;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => loadPreset(preset)}
                      className="text-left bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/50 rounded-xl p-4 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">{preset.icon}</span>
                        <div>
                          <div className="text-white font-bold text-sm">{preset.name}</div>
                          <div className="flex gap-2 text-[10px] text-white/40">
                            <span>{preset.bedrooms > 0 ? `${preset.bedrooms} Bed` : 'Studio'}</span>
                            <span>• {preset.bathrooms} Bath</span>
                            <span>• {preset.rooms.length} Rooms</span>
                          </div>
                        </div>
                      </div>
                      {/* Mini preview */}
                      <div className="bg-slate-900/60 rounded-lg border border-white/5 overflow-hidden mb-2" style={{ height: 80 }}>
                        <div style={{ position: 'relative', width: preset.config.width * scale, height: preset.config.height * scale, margin: 'auto', marginTop: Math.max(0, (80 - preset.config.height * scale) / 2) }}>
                          {preset.rooms.map((room, i) => (
                            <div
                              key={i}
                              className="absolute rounded-sm"
                              style={{
                                left: room.x * scale,
                                top: room.y * scale,
                                width: room.width * scale,
                                height: room.height * scale,
                                backgroundColor: room.color + '50',
                                border: `0.5px solid ${room.color}80`,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-white/40 text-xs leading-relaxed line-clamp-2">{preset.description}</p>
                      <div className="flex gap-1.5 mt-2 flex-wrap">
                        <span className="bg-blue-500/20 text-blue-300 text-[9px] px-1.5 py-0.5 rounded-full">{preset.config.width}×{preset.config.height} {preset.config.unit}</span>
                        <span className="bg-orange-500/20 text-orange-300 text-[9px] px-1.5 py-0.5 rounded-full">{preset.furniture.length} items</span>
                        {preset.hasSecretRoom && <span className="bg-red-500/20 text-red-300 text-[9px] px-1.5 py-0.5 rounded-full">🔒 Secret</span>}
                        <span className="bg-cyan-500/20 text-cyan-300 text-[9px] px-1.5 py-0.5 rounded-full">❄️ AC</span>
                        <span className="bg-green-500/20 text-green-300 text-[9px] px-1.5 py-0.5 rounded-full">🚪 Doors</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="text-white/30 text-xs text-center mt-4">⚠️ Loading a preset will replace your current design</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
