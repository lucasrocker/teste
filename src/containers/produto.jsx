import React from 'react';
import { useCart } from '../contexts/CartContext';
import { produtos } from './produtos';
import './produto.css';

function Produto({ searchTerm = '' }) {
  const { addItem } = useCart();

  const filteredProducts = produtos.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="produtos-page">
      <div className="page-header">{searchTerm ? `Resultados para: "${searchTerm}"` : 'Nossos Produtos'}</div>

      {filteredProducts.length === 0 ? (
        <div className="no-results">
          Nenhum produto encontrado para "{searchTerm}". Tente outros termos!
        </div>
      ) : (
        <div className="products-list">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-modern">
              <div className="product-badge">-20% OFF</div>
              <img src={product.img} alt={product.name} className="product-image" />
              <div className="product-details">
                <h3 className="product-name">{product.name}</h3>
                <span className="product-category">{product.category}</span>
                <p className="product-desc">Produto de qualidade premium do Souza Bueno</p>
                <div className="price-section">
                  <span className="current-price">{product.price}</span>
                  <span className="old-price"></span>
                </div>
                <button className="add-btn" onClick={() => addItem({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  img: product.img
                })}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Produto;

