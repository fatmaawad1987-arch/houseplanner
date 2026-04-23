import { useState } from 'react';
import { HouseConfig, Room, FurnitureItem } from './types';
import HouseSetup from './components/HouseSetup';
import FloorPlanEditor from './components/FloorPlanEditor';
import PresetBuilder from './components/PresetBuilder';

type AppScreen = 'setup' | 'presets' | 'editor';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('setup');
  const [houseConfig, setHouseConfig] = useState<HouseConfig | null>(null);
  const [initialRooms, setInitialRooms] = useState<Room[]>([]);
  const [initialFurniture, setInitialFurniture] = useState<FurnitureItem[]>([]);

  const handleSetupComplete = (config: HouseConfig) => {
    setHouseConfig(config);
    setInitialRooms([]);
    setInitialFurniture([]);
    setScreen('editor');
  };

  const handlePresetSelect = (config: HouseConfig, rooms: Room[], furniture: FurnitureItem[]) => {
    setHouseConfig(config);
    setInitialRooms(rooms);
    setInitialFurniture(furniture);
    setScreen('editor');
  };

  const handleBackToSetup = () => {
    setScreen('setup');
    setHouseConfig(null);
    setInitialRooms([]);
    setInitialFurniture([]);
  };

  if (screen === 'presets') {
    return (
      <PresetBuilder
        onSelect={handlePresetSelect}
        onBack={() => setScreen('setup')}
      />
    );
  }

  if (screen === 'editor' && houseConfig) {
    return (
      <FloorPlanEditor
        config={houseConfig}
        onBack={handleBackToSetup}
        initialRooms={initialRooms}
        initialFurniture={initialFurniture}
      />
    );
  }

  return (
    <HouseSetup
      onComplete={handleSetupComplete}
      onOpenPresets={() => setScreen('presets')}
    />
  );
}
