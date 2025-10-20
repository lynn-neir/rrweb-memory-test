import { useState } from 'react'
import { record } from 'rrweb';

function App() {
  const [count, setCount] = useState(0)

  const handleCountChange = () => {
    setCount((prevCount) => {
      const stop = record({
        emit(event) {
          console.log(event);
        },
      });
      stop();
      const newCount = prevCount + 1;
      return newCount;
    });
  };

  return (
    <>
      <h1>main - click button to increase count and memory will increase unbounded</h1>
      <div>
        <div style={{ marginBottom: '10px' }}>
          <button onClick={handleCountChange}>
            count is {count}
          </button>
        </div>
        <iframe 
          src={`http://localhost:5173/iframe.html?count=${count}`} 
          width="100%" 
          height="100%"
        ></iframe>
      </div>
    </>
  )
}

export default App
