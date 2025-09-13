import React, { useState, useEffect } from 'react';
import HeartRateChart from './HeartRateChart';
import BrainActivityChart from './BrainActivityChart';
import LungCapacityGauge from './LungCapacityGauge';

const generateHeartRateData = () =>
  Array.from({ length: 20 }, () => Math.floor(60 + Math.random() * 40));

const generateLungCapacity = () => Math.floor(50 + Math.random() * 50);

function App() {
  const [heartRateData, setHeartRateData] = useState(generateHeartRateData());
  const [brainData, setBrainData] = useState([]);
  const [lungCapacity, setLungCapacity] = useState(generateLungCapacity());

  // Fetch real data from OpenFDA
  useEffect(() => {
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
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Health Landmarks Dashboard</h1>
      <button onClick={() => {
        setHeartRateData(generateHeartRateData());
        setLungCapacity(generateLungCapacity());
      }}>
        Refresh Mock Data
      </button>
      <h2>Heart Rate</h2>
      <HeartRateChart data={heartRateData} />
      <h2>Drug Report Frequency (Brain Activity)</h2>
      <BrainActivityChart data={brainData} />
      <h2>Lung Capacity</h2>
      <LungCapacityGauge capacity={lungCapacity} />
    </div>
  );
}

export default App;
