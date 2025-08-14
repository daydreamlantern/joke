// App.js

import React from 'react';
import JokeGenerator from './components/JokeGenerator';  // Ensure the path is correct
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="card">
        <h1>Random Joke Generator 😂</h1>
        <JokeGenerator />
      </div>
    </div>
  );
}

export default App;
