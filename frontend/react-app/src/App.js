import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('Welcome to your React App!');

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  const handleIncrement = () => {
    setCount(prev => prev + 1);
  };

  const handleDecrement = () => {
    setCount(prev => prev - 1);
  };

  const handleReset = () => {
    setCount(0);
    setMessage('Counter reset!');
    setTimeout(() => setMessage('Welcome to your React App!'), 2000);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 React Development Workspace</h1>
        <p className="message">{message}</p>
        
        <div className="counter-section">
          <h2>Interactive Counter</h2>
          <div className="counter-display">
            <span className="count">{count}</span>
          </div>
          
          <div className="button-group">
            <button onClick={handleDecrement} className="btn btn-secondary">
              -
            </button>
            <button onClick={handleReset} className="btn btn-danger">
              Reset
            </button>
            <button onClick={handleIncrement} className="btn btn-primary">
              +
            </button>
          </div>
        </div>

        <div className="features-section">
          <h3>✨ Features Ready</h3>
          <ul>
            <li>React Hooks (useState, useEffect)</li>
            <li>Modern CSS styling</li>
            <li>Component-based architecture</li>
            <li>Hot reload development</li>
            <li>Testing setup</li>
          </ul>
        </div>
      </header>
    </div>
  );
}

export default App;