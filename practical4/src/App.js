import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);
  const handleReset = () => setCount(0);
  const handleIncrementFive = () => setCount(count + 5);

  return (
    <div style={{ textAlign: 'center', marginTop: '30px', fontFamily: 'Arial' }}>
      <h2>Count: {count}</h2>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleIncrement} style={{ marginLeft: '5px' }}>Increment</button>
        <button onClick={handleDecrement} style={{ marginLeft: '5px' }}>Decrement</button>
        <button onClick={handleIncrementFive} style={{ marginLeft: '5px' }}>Increment 5</button>
      </div>

      <h1>Welcome to CHARUSAT!!!</h1>

      <div>
        <label>First Name: </label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>Last Name: </label>
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
      </div>

      <div style={{ marginTop: '20px' }}>
        <p>First Name: <strong>{firstName}</strong></p>
        <p>Last Name: <strong>{lastName}</strong></p>
      </div>
    </div>
  );
}

export default App;