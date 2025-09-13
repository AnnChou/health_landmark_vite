import React, { useState, useEffect } from 'react';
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
  const [useApi, setUseApi] = useState(false);
  const [heartRateData, setHeartRateData] = useState(generateHeartRateData());
  const [brainData, setBrainData] = useState(generateBrainData());
  const [lungCapacity, setLungCapacity] = useState(generateLungCapacity());

  useEffect(() => {
    if (useApi) {
      fetch('https://api.fda.gov/drug/event.json?count=patient.drug.medicinalproduct.exact&limit=4')
        .then(res => res.json())
        .then(data => {
          const formatted = data.results.map(item => ({
            region: item.term,
            activity: item.count
          }));
          setBrainData(formatted);
        })
        .catch(err => console.error('OpenFDA fetch error:', err));
    } else {
      setBrainData(generateBrainData());
    }
  }, [useApi]);

  const refreshMockData = () => {
    setHeartRateData(generateHeartRateData());
    setLungCapacity(generateLungCapacity());
    if (!useApi) setBrainData(generateBrainData());
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Health Landmarks Dashboard</h1>
      <label>
        <input
          type="checkbox"
          checked={useApi}
          onChange={() => setUseApi(!useApi)}
        />
        Use API data for Brain Activity
      </label>
      <br />
      <button onClick={refreshMockData}>Refresh Data</button>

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
