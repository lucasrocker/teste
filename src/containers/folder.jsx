import React from 'react';
import Button from './Button';
import '../App.css';

function Folder({ products, onAddToCart }) {
  if (products.length === 0) {
    return <p style={{textAlign: 'center', gridColumn: '1/-1', padding: '2rem'}}>Nenhum produto encontrado.</p>;
  }

  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product">
<img src={product.img} alt={product.name} className="product-image" />
          <div className="product-info">
            <h3>{product.name}</h3>
            <div className="product-price">{product.price}</div>
            <Button onClick={() => onAddToCart(product)}>Adicionar ao Carrinho</Button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Folder;

