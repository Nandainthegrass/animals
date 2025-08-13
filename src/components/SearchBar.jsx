import React, { useState } from "react";
import './SearchBar.css';

export default function SearchBar ({ userCode, setUserCode }) {

  function handleFormSubmit (e) {
    e.preventDefault();
    const code = document.getElementById("search").value;
    setUserCode(code);
  }

  return (
    <form action="" onSubmit={(e) => handleFormSubmit(e)}>  
    <div id="search-container">
      <input type="text" id="search" placeholder="  @search for a code" />
      <button id="submit" type="submit">SEND</button>
    </div>
    </form>
  )
}