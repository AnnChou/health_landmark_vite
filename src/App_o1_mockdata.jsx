import React, { useState } from 'react';
import HeartRateChart from './HeartRateChart';
import BrainActivityChart from './BrainActivityChart';
import LungCapacityGauge from './LungCapacityGauge';

const generateHeartRateData = () =>
  Array.from({ length: 20 }, () => Math.floor(60 + Math.random() * 40));

const generateBrainData = () => [
  { region: 'Frontal', activity: Math.floor(Math.random() * 100) },
  { region: 'Parietal', activity: Math.floor(Math.random() * 100) },
  { region: 'Temporal', activity: Math.floor(Math.random() * 100) },
  { region: 'Occipital', activity: Math.floor(Math.random() * 100) }
];

const generateLungCapacity = () => Math.floor(50 + Math.random() * 50);

function App() {
  const [heartRateData, setHeartRateData] = useState(generateHeartRateData());
  const [brainData, setBrainData] = useState(generateBrainData());
  const [lungCapacity, setLungCapacity] = useState(generateLungCapacity());

  return (
    <div style={{ padding: '20px' }}>
      <h1>Health Landmarks</h1>
      <button onClick={() => {
        setHeartRateData(generateHeartRateData());
        setBrainData(generateBrainData());
        setLungCapacity(generateLungCapacity());
      }}>
        Refresh Data
      </button>
      <h2>Heart Rate</h2>
      <HeartRateChart data={heartRateData} />
      <h2>Brain Activity</h2>
      <BrainActivityChart data={brainData} />
      <h2>Lung Capacity</h2>
      <LungCapacityGauge capacity={lungCapacity} />
    </div>
  );
}

export default App;
