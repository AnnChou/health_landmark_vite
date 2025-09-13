import React from 'react';
import HeartRateChart from './HeartRateChart';
import BrainActivityChart from './BrainActivityChart';
import LungCapacityGauge from './LungCapacityGauge';




function App() {

const generateHeartRateData = () =>
  Array.from({ length: 20 }, () => Math.floor(60 + Math.random() * 40));

const generateBrainData = () => [
  { region: 'Frontal', activity: Math.floor(Math.random() * 100) },
  { region: 'Parietal', activity: Math.floor(Math.random() * 100) },
  { region: 'Temporal', activity: Math.floor(Math.random() * 100) },
  { region: 'Occipital', activity: Math.floor(Math.random() * 100) }
];

const generateLungCapacity = () => Math.floor(50 + Math.random() * 50);

const [heartRateData, setHeartRateData] = useState(generateHeartRateData());
const [brainData, setBrainData] = useState(generateBrainData());
const [lungCapacity, setLungCapacity] = useState(generateLungCapacity());


const lungCapacity = 85; // percent

<button onClick={() => {
  setHeartRateData(generateHeartRateData());
  setBrainData(generateBrainData());
  setLungCapacity(generateLungCapacity());
}}>
  Refresh Data
</button>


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
