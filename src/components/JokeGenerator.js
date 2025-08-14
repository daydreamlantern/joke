
import React, { useState } from 'react';

const JokeGenerator = () => {
  // ES6: useState for managing state (joke)
  const [joke, setJoke] = useState('Click the button to get a joke!');

  // ES6: Arrow function + async/await for fetching joke
  const getJoke = async () => {
    try {
      const response = await fetch('https://official-joke-api.appspot.com/jokes/random');
      const { setup, punchline } = await response.json(); 
      setJoke(`${setup} - ${punchline}`);  
    } catch (error) {
      setJoke('Oops! Something went wrong.');
    }
  };

  return (
    <div>
      <div id="joke">{joke}</div>
      <button onClick={getJoke}>Get Joke</button>
    </div>
  );
}

export default JokeGenerator;
