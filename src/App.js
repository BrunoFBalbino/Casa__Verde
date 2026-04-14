import './App.css';
import { useState } from 'react';
import Home from './components/Home'
import Build from './components/build'
import Menu from './components/Menu';

function App() {

  const [pagina, setPagina] = useState("home")
 const mudarPagina = (pagina) => {
  setPagina(pagina);
 }

  return (
    <div className="App">
      <Menu mudarPagina={mudarPagina} />

      {pagina === "home" && <Home />}
      {pagina === "build" && <Build />}



    </div>
  );
}

export default App;
