import "./Header.css";
import logoIsima from "../assets/logo-isima.png";

export const Header = () => {
  return (
    <header className="header">
      <img src={logoIsima} alt="Logo ISIMA" />
      <div className="header-titre">
        <h1>Institut Supérieur d'Informatique de Mahdia</h1>
        <p>ISIMA</p>
      </div>
    </header>
  );
};
