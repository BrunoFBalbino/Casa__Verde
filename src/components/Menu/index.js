import './Menu.css';
import logo from '../../assets/imagens/logo.png';
import construcao from '../build/index.js';


function Menu({mudarPagina}) {
    const url = {construcao}
    return(
        <div className='barra'>
        <nav className="menu">
            <h1 className="menu__logo"><img src={logo} alt="logo" /></h1>
             <ul className='menu-lista'>
                <li onClick={()=> mudarPagina("home")}>Home</li>
                /

                <li onClick={()=> mudarPagina("build")}>Como fazer</li>
                /
                <li onClick={()=> mudarPagina("build")}>Ofertas</li>
                /
                <li onClick={()=> mudarPagina("build")}>Depoimentos</li>
                /
                <li onClick={()=> mudarPagina("build")}>Vídeos</li>
                /
                <li onClick={()=> mudarPagina("build")}> Meu carrinho</li>
            </ul>
        </nav></div>
    );
}
export default Menu;