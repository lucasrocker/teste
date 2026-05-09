import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import Entregas from './entregas';
import './carrinho.css';

function Carrinho() {
  const { cart, removeItem, updateQuantity, clearCart } = useCart();
  const [selectedDeliverySlot, setSelectedDeliverySlot] = useState(null);

  const subtotal = cart.reduce((sum, item) => sum + (parseFloat(item.price.replace('R$ ', '').replace(',', '.')) * item.quantity), 0);
  const deliveryFee = selectedDeliverySlot ? selectedDeliverySlot.fee : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="carrinho-page">
      <div className="carrinho-header">
        <h1>🛒 Meu Carrinho</h1>
        <p>{cart.length} {cart.length === 1 ? 'item' : 'itens'}</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h2>Seu carrinho está vazio</h2>
          <p>Adicione produtos para ver aqui!</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <div className="price-section">
                    <span className="item-price">R$ {item.price.replace('R$ ', '')}</span>
                  </div>
                </div>
                <div className="quantity-control">
                  <button 
                    className="qty-btn" 
                    onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                  >
                    -
                  </button>
                  <span className="qty">{item.quantity}</span>
                  <button 
                    className="qty-btn" 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button className="remove-btn" onClick={() => removeItem(item.id)}>
                  ✕
                </button>
                <div className="item-total">
                  R$ {(parseFloat(item.price.replace('R$ ', '').replace(',', '.')) * item.quantity).toFixed(2).replace('.', ',')}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
            </div>
            {deliveryFee > 0 && (
              <div className="summary-row">
                <span>Entrega:</span>
                <span>+ R$ {deliveryFee.toFixed(2).replace('.', ',')}</span>
              </div>
            )}
            <div className="summary-row total">
              <span>Total:</span>
              <span className="total-price">R$ {total.toFixed(2).replace('.', ',')}</span>
            </div>
            <div className="delivery-section">
              <Entregas selectedSlot={selectedDeliverySlot} onSelectSlot={setSelectedDeliverySlot} />
            </div>
            <div className="checkout-actions">
              <button className="clear-cart-btn" onClick={clearCart}>
                Limpar Carrinho
              </button>
              <button className="checkout-btn" onClick={() => window.location.hash = '#pagamentos'}>
                Finalizar Compra R$ {total.toFixed(2).replace('.', ',')}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Carrinho;

