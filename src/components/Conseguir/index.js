import React from 'react';
import './Conseguir.css';
import img from '../../assets/imagens/Mask Group.png';

function index() {
  return (
    <div className="conteiner">
      <div className="conteudo">
        <section className="imagem"><img src={img} alt="Imagem de conseguir" /></section>
        <section className="texto">
          <p>Como conseguir </p>
          <h1>minha planta</h1>
          <li className="topicos"><div className="form" />Escolha suas plantas</li>
          <li className="topicos"><div className="form" />Faça seu pedido</li>
          <li className="topicos"><div className="form" />Aguarde na sua casa</li>
        </section>
      </div>
    </div>
  )
}

export default index