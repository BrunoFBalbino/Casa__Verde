import flor from '../../assets/imagens/imagem-hero 1.png'
import './Hero.css';
import { useState } from 'react';
// import { sendSimpleMessage } from '../../../backend/mailService';
<style>
@import url('https://fonts.googleapis.com/css2?family=Elsie+Swash+Caps:wght@400;900&display=swap');
</style>

function Hero() {

  const [email, setEmail] = useState('');

  async function handleSubmit(event) {
  event.preventDefault();
  if (!email) return;

  try {
    const response = await fetch("http://localhost:3001/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error("Erro ao enviar email");
    }

    alert(`Obrigado! Você receberá novidades no e-mail ${email}`);
    setEmail("");
    // sendSimpleMessage(email);

  } catch (error) {
    alert("Erro ao enviar. Tente novamente.");
    console.error(error);
  }
}
  return (
    <div className="hero">
      <div className="hero_container">
        <section className="hero__textos">
          <p className="hero__upTitle">Sua casa com as </p>
          <h1 className="hero__title">melhores<br/>plantas</h1>
          <p className="hero__subtitle">Encontre aqui uma vasta seleção de plantas para decorar a sua casa e
            torná-lo uma pessoa mais feliz no seu dia a dia. Entre com seu e-mail e assine nossa newsletter
            para saber das novidades da marca.</p>

          <form className="hero__form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Insira seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Assinar newsletter</button>
          </form>
        </section>
        <section className='hero__flor'><img src={flor} alt="flor" /></section>
      </div></div>
  )
}

export default Hero