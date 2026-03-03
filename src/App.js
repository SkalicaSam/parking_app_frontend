import React, { useState } from 'react';
import Header from './components/Header';
import ParkingGrid from './components/ParkingGrid';

// Dočasné dáta, neskôr ich budeme načítavať z backendu
const initialSpots = [
  { id: 'A1', isOccupied: true },
  { id: 'A2', isOccupied: false },
  { id: 'A3', isOccupied: false },
  { id: 'A4', isOccupied: true },
  { id: 'A5', isOccupied: false },
  { id: 'B1', isOccupied: false },
  { id: 'B2', isOccupied: true },
  { id: 'B3', isOccupied: false },
  { id: 'B4', isOccupied: false },
  { id: 'B5', isOccupied: true },
];


function App() {
  const [spots, setSpots] = useState(initialSpots);

  const handleSpotClick = (spotId) => {
    setSpots(currentSpots =>
      currentSpots.map(spot =>
        spot.id === spotId ? { ...spot, isOccupied: !spot.isOccupied } : spot
      )
    );
  };

  return (
    <div className="App">
        <Header />
              <main className="container mx-auto p-4">
                <ParkingGrid spots={spots} onSpotClick={handleSpotClick} />
                <p>Welcome to the Parking App!</p>
              </main>
      <h1>Parking App Frontend</h1>
    </div>
  );
}

export default App;
