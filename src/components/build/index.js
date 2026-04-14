import build from '../../assets/imagens/plant_builder.png';
import './construcao.css';

function Construcao() {
  return (
    <div className='build'>
      <img src={build} alt="construção em andamento" />
    </div>
  );
}

export default Construcao;