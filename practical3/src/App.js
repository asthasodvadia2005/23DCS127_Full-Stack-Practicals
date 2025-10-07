import React, { useState, useEffect } from 'react';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup on unmount
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={styles.container}>
      <h1>Welcome!</h1>
      <p style={styles.time}>
        Current Date and Time: {currentTime.toLocaleString()}
      </p>
    </div>
  );
}

// Optional styling
const styles = {
  container: {
    textAlign: 'center',
    marginTop: '20%',
    fontFamily: 'Arial, sans-serif',
  },
  time: {
    fontSize: '1.5rem',
    color: '#333',
  },
};

export default App;
