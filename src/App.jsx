import React, { useState, useEffect } from 'react'
import Nav from './containers/nav'
import Carrossel from './containers/carrossel'
import Button from './containers/Button'
import Input from './containers/input'
import Produto from './containers/produto'
import Carrinho from './containers/carrinho'
import Conta from './containers/conta'
import NossaHistoria from './containers/nossahistoria'
import Pagamentos from './containers/pagamentos'
import Footer from './containers/footer'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showResults, setShowResults] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [showHistoria, setShowHistoria] = useState(false)
  const [showPagamentos, setShowPagamentos] = useState(false)
  const [showConta, setShowConta] = useState(false)

  useEffect(() => {
    console.log('Search term:', searchTerm, 'Show results:', showResults);
  }, [searchTerm, showResults]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#carrinho') {
        setShowCart(true);
        setShowHistoria(false);
        setShowPagamentos(false);
        setShowConta(false);
        setShowResults(false);
        setSearchTerm('');
      } else if (hash === '#historia') {
        setShowHistoria(true);
        setShowCart(false);
        setShowPagamentos(false);
        setShowConta(false);
        setShowResults(false);
        setSearchTerm('');
      } else if (hash === '#pagamentos') {
        setShowPagamentos(true);
        setShowCart(false);
        setShowHistoria(false);
        setShowConta(false);
        setShowResults(false);
        setSearchTerm('');
      } else if (hash === '#conta') {
        setShowConta(true);
        setShowCart(false);
        setShowHistoria(false);
        setShowPagamentos(false);
        setShowResults(false);
        setSearchTerm('');
      } else {
        setShowCart(false);
        setShowHistoria(false);
        setShowPagamentos(false);
        setShowConta(false);
        setShowResults(false);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const onToggleCart = () => {
    setShowCart(!showCart);
    setShowHistoria(false);
    setShowPagamentos(false);
    setShowConta(false);
    setShowResults(false);
    setSearchTerm('');
    if (!showCart) {
      window.history.pushState(null, null, '#carrinho');
    } else {
      window.history.pushState(null, null, window.location.pathname);
    }
  };

  const onToggleHistoria = () => {
    setShowHistoria(!showHistoria);
    setShowCart(false);
    setShowPagamentos(false);
    setShowConta(false);
    setShowResults(false);
    setSearchTerm('');
    if (!showHistoria) {
      window.history.pushState(null, null, '#historia');
    } else {
      window.history.pushState(null, null, window.location.pathname);
    }
  };

  const onToggleConta = () => {
    setShowConta(!showConta);
    setShowCart(false);
    setShowHistoria(false);
    setShowPagamentos(false);
    setShowResults(false);
    setSearchTerm('');
    if (!showConta) {
      window.history.pushState(null, null, '#conta');
    } else {
      window.history.pushState(null, null, window.location.pathname);
    }
  };

  return (
    <div className="app">
      <Nav 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setShowResults={setShowResults}
        setShowCart={setShowCart}
        setShowHistoria={setShowHistoria}
        setShowPagamentos={setShowPagamentos}
        onToggleCart={onToggleCart}
        showCart={showCart}
        onToggleHistoria={onToggleHistoria}
        showHistoria={showHistoria}
        showConta={showConta}
        onToggleConta={onToggleConta}
      />
      <Carrossel />
      <main className="main">
        {(!showResults && !showCart && !showHistoria && !showPagamentos && !showConta) && (
          <Produto searchTerm={searchTerm} />
        )}
        {showConta ? (
          <Conta />
        ) : showHistoria ? (
          <NossaHistoria />
        ) : showCart ? (
          <Carrinho />
        ) : showPagamentos ? (
          <Pagamentos />
        ) : showResults && searchTerm ? (
          <Produto searchTerm={searchTerm} />
        ) : null}
      </main>
      <Footer />
    </div>
  )
}

export default App

