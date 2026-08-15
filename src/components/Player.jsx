import { useState, useRef } from 'react';


export default function Player() {

  const [Clicked, setClicked] = useState("Welcome Unknown entity");

  const playerName = useRef();

  function handleClick() {
    setClicked(`Welcome ${playerName.current.value}`);
    playerName.current.value = ''
  }

  return (
    <section id="player">
      <h2>{Clicked}</h2>
      <p>
        <input type="text" ref={playerName} />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
