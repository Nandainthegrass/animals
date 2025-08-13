

import React from "react";
import './NavBar.css';
import Toggle from "./Toggle";

export default function NavBar ({animal, setAnimal}) {
  return (
    <nav>
      <h1 id="logo">HTTP CODES</h1>
      <div id="size-reducer">
        <Toggle animal={animal} setAnimal={setAnimal} />
      </div>
    </nav>
  )
}