import React from 'react';
import HeartRateChart from './HeartRateChart';
import BrainActivityChart from './BrainActivityChart';
import LungCapacityGauge from './LungCapacityGauge';




function App() {
  const heartRateData = [72, 75, 78, 74, 76, 80, 77];
  const brainData = [
  { region: 'Frontal', activity: 80 },
  { region: 'Parietal', activity: 65 },
  { region: 'Temporal', activity: 70 },
  { region: 'Occipital', activity: 60 }
];
const lungCapacity = 85; // percent

  return (
    <div>
      <h1>Health Landmarks</h1>
      <HeartRateChart data={heartRateData} />
      <BrainActivityChart data={brainData} />
      <LungCapacityGauge capacity={lungCapacity} />
    </div>
  );
}

export default App;
