import React from 'react';
import './footer.css';  // Create if needed or style in App.css

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Souza Bueno Supermercados</h3>
          <p>Seu supermercado de confiança desde 1985.</p>
        </div>
        <div className="footer-section">
          <h4>Contato</h4>
          <p>Telefone: (11) 9999-9999</p>
          <p>Email: contato@souzabueno.com</p>
        </div>
        <div className="footer-section">
          <h4>Links Úteis</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#historia">Nossa História</a></li>
            <li><a href="#carrinho">Carrinho</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Souza Bueno Supermercados. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;

