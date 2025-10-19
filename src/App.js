import React from 'react';
import './App.css';

function displayEmojiName(event){
  alert(event.target.id);
} 

const emojis = [
  { emoji: '😀', name: 'grinning face', id: 'grinning' },
  { emoji: '🎉', name: 'party popper', id: 'party' },
  { emoji: '💃', name: 'woman dancing', id: 'woman' },
];
function App() {

  const titleText     = "Hello guys!";
  const greeting      = "greeting"
  const displayAction =  false;

  return (
    <div className="container">
      <h1 id={greeting}> {titleText} </h1>
      {displayAction && <p> I am writing...</p>}
      <ul>
       {emojis.map((item) => (
        <li key = {item.name}>
          <button onClick={displayEmojiName}>
            <span role="img" aria-label={item.name} id={item.id}> {item.emoji}
               </span>
          </button>
        </li>
       ))}
      </ul>
    </div>
  );

}

export default App;
