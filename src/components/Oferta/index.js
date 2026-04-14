import React, { useEffect, useState } from 'react'
import './ofertas.css'

<style>
  @import url('https://fonts.googleapis.com/css2?family=Elsie+Swash+Caps:wght@400;900&display=swap');
</style>

function Ofertas() {

  const [ofertas, setOfertas] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3002/users')
      .then(response => response.json())
      .then(data => setOfertas(data))
      .catch(error => console.error('Erro ao buscar ofertas:', error));
  }, []);

  function ofertasEmEstoque(item) {
    return item.filter(item => item.estoque > 0);
  }

  console.log(ofertasEmEstoque(ofertas));


  return (
    <>
      <div className='ofertas_container'>
        <div><h1>Conheça nossas</h1><h2>ofertas</h2></div>

        <div className='produtos_container' >
        {ofertasEmEstoque(ofertas).map((oferta) => (
            <div key={oferta.id} className='ofertas'>
              <img src={oferta.img} alt="planta" />
              <section>
                <h3>{oferta.title}</h3>
                <p>R$ {oferta.price.toFixed(2)}</p>
                <button>Comprar →</button>
              </section>
            </div>
        ))}
        </div>

      </div>
    </>
  )
}

export default Ofertas;