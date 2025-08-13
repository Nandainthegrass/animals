import { useState } from "react";
import "./Toggle.css";

export default function Toggle({ animal, setAnimal }) {
  const [selected, setSelected] = useState("cats");

  return (
    <div className="toggle-container">
      <button
        className={selected === "cats" ? "active" : ""}
        onClick={() => {
          setSelected("cats");
          setAnimal("cat");
        }}
      >
        CATS
      </button>
      <button
        className={selected === "dogs" ? "active" : ""}
        onClick={() => {
          setSelected("dogs");
          setAnimal("dog");
        }}
      >
        DOGS
      </button>
    </div>
  );
}
;