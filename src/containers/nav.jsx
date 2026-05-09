import React, { useState } from 'react';
import Input from './input';
import Button from './Button';
import './nav.css';

const Nav = ({ searchTerm, setSearchTerm, setShowResults, setShowCart, setShowHistoria, setShowPagamentos, onToggleCart, showCart, onToggleHistoria, showHistoria }) => {
  const [showCategories, setShowCategories] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = [
    'grãos',
    'óleos',
    'laticínios',
    'bebidas',
    'padaria'
  ];

  const handleSearch = () => {
    const term = searchTerm.trim();
    if (term) {
      console.log('Nav search for:', term);
      setShowResults(true);
      setShowCart(false);
      setShowHistoria(false);
      setShowPagamentos(false);
    } else {
      alert('Digite um termo para buscar');
    }
  };

  const handleCategorySearch = (category) => {
    setSearchTerm(category);
    setShowCategories(false);
    handleSearch();
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <nav>
        <div className="nav-container">
          <div className="nav-logo">
            <img src="/images/images.png" alt="Souza Bueno Logo" className="logo-img" />
          </div>
          <div className="nav-search">
            <Input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar produtos..."
            />
            <Button onClick={handleSearch}>🔍</Button>
          </div>
          <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <li><a href="#home">Home</a></li>
            <li className="dropdown">
              <a 
                href="#produtos"
                onClick={(e) => {
                  e.preventDefault();
                  setShowCategories(!showCategories);
                }}
              >
                Produtos ▼
              </a>
              {showCategories && (
                <div className="dropdown-menu" style={{display: 'block'}}>
                  {categories.map((cat, index) => (
                    <a key={index} onClick={(e) => {
                      e.preventDefault();
                      handleCategorySearch(cat);
                    }}>
                      {cat}
                    </a>
                  ))}
                </div>
              )}
            </li>
            <li><a href="#historia" onClick={(e) => {
                  e.preventDefault();
                  onToggleHistoria();
                }} className={showHistoria ? 'active' : ''}>Nossa História</a></li>
            <li><a href="#carrinho" onClick={(e) => {
                  e.preventDefault();
                  onToggleCart();
                }} className={showCart ? 'active' : ''}>🛒 Carrinho</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
          <div className="hamburger" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>
      {isMenuOpen && (
        <>
          <div className={`nav-overlay ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}></div>
        </>
      )}
    </>
  )
}

export default Nav;

