import { useEffect, useState } from 'react';
import NavBar from './components/NavBar';
import './App.css';
import SearchBar from './components/SearchBar';
import codexData from './codeX.json';
import codecData from './codeC.json';

function App() {

  // const [imgUrl, setImgUrl] = useState("");
  const [animal, setAnimal] = useState("cat");
  const [userCode, setUserCode] = useState(null);
  const [isError, setIsError] = useState(false);
  const [codeData, setcodeData] = useState(() => randomPick());

  function randomPick () {
    const codes = Object.keys(codexData.codes);
    const randomCode = codes[Math.floor(Math.random() * codes.length)]; 
    setIsError(false);
    return getData(randomCode);
  }

  function userPick () {
    if (userCode && codexData.codes.hasOwnProperty(userCode)) {
      setIsError(false);
      return getData(userCode);
    } else {
      setIsError(true);
      return getData("404");
    }
  }

  function getData (chosenCode) {
    const codeName = codexData.codes[chosenCode].name;
    const codeExpl = codexData.codes[chosenCode].explanation;

    const firstDigit = chosenCode.charAt(0);
    const categoryKey = {
      "1": "1xx_informational",
      "2": "2xx_success",
      "3": "3xx_redirection",
      "4": "4xx_client_error",
      "5": "5xx_server_error"
    }[firstDigit];

    const categoryDesc = codecData.categories[categoryKey];
    
    return {
      code: chosenCode,
      name: codeName,
      explanation: codeExpl,
      category: categoryKey,
      categoryDescription: categoryDesc,
      imgUrl: `https://http.${animal}/${chosenCode}.jpg`
    };
  }

  useEffect(() => {
    setcodeData(userPick());
  }, [userCode, animal]);

  useEffect(() => {
    setcodeData(randomPick());
  }, []);

  return (
    <div id='page-container'>
      <NavBar animal={animal} setAnimal={setAnimal} />
      <div id='http-desc-container'>
        <p id='http-desc'>HTTP status codes are 3-digit numbers that tell a browser or client what happened when it requested something from a server.</p>
      </div>
      <div id="search-and-note">
        <SearchBar userCode={userCode} setUserCode={setUserCode} />
        <p id='note'>{ isError ? "Does the code exist?" : "Click On Image To Get Another."}</p>
      </div>
      <div id='grid'>
        <div id='category-desc' className='details'>
          <h1 id='category'>{codeData.category}</h1>
          <p id='desc-text'>{codeData.categoryDescription}</p>
        </div>
        <div id="picture">
          <img src={codeData.imgUrl} id='anim-img' alt="Picture" onClick={() => setcodeData(randomPick())} />
        </div>
        <div id='desc-2' className='details'>
          <h1>{codeData.code}</h1>
          <h3>{`(${codeData.name})`}</h3>
          <p>{codeData.explanation}</p>
        </div>
      </div>
      <div id='learn-more'>
        <span><u>Learn More</u></span>
      </div>
      <footer>
        <p><u><a href="https://github.com/Nandainthegrass" target='_blank'>Made by Nanda</a></u></p>
        <p><u><a href="https://nandainthegrass.gitub.io" target='_blank'>Other sites</a></u></p>
      </footer>
    </div>
  )
}

export default App
