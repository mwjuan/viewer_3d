import ThreeSixty from 'react-360-view'
import './App.css';

function App() {
  return (
    <div>
      <ThreeSixty
        amount={26}
        imagePath="https://scaleflex.cloudimg.io/width/600/q35/https://scaleflex.ultrafast.io/https://scaleflex.airstore.io/demo/chair-360-36"
        // imagePath="./images"
        fileName="chair_{index}.jpg?v1"
        // fileName="map.svg?v1"
      />
    </div>
  );
}

export default App;
