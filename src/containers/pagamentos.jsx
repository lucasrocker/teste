import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import Button from './Button';
import './pagamentos.css';

function Pagamentos() {
  const { cart, clearCart } = useCart();
  const [selectedPayment, setSelectedPayment] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + (parseFloat(item.price.replace('R$ ', '').replace(',', '.')) * item.quantity), 0);
  const selectedDeliverySlot = JSON.parse(localStorage.getItem('selectedDeliverySlot') || 'null');
  const deliveryFee = selectedDeliverySlot ? selectedDeliverySlot.fee : 0;
  const discount = selectedPayment === 'pix' ? subtotal * 0.1 : 0;
  const total = subtotal + deliveryFee - discount;

  const handlePayment = () => {
    if (!selectedPayment) {
      alert('Selecione uma forma de pagamento');
      return;
    }
    let message = `✅ Pagamento processado com ${selectedPayment.toUpperCase()}!\n\n`;
    message += `Pedido #${Math.floor(Math.random()*10000)} confirmado.\n`;
    message += `Total: R$ ${total.toFixed(2).replace('.', ',')}\n`;
    if (deliveryFee > 0) {
      message += `Entrega: ${selectedDeliverySlot.time} (R$ ${deliveryFee.toFixed(2).replace('.', ',')})\n`;
    }
    message += `Obrigado pela preferência, Souza Bueno!`;
    alert(message);
    clearCart();
  };

  const paymentOptions = [
    { id: 'cartao', title: 'Cartão de Crédito', icon: '💳', description: 'Parcelamento em até 12x' },
    { id: 'pix', title: 'Pix', icon: '📱', description: '10% OFF imediato' },
    { id: 'boleto', title: 'Boleto Bancário', icon: '🏦', description: 'Pague em 3 dias úteis' }
  ];

  return (
    <div className="pagamentos-page">
      <div className="pagamentos-header">
        <h1>Finalizar Compra</h1>
        <p>Revise seu pedido e escolha a forma de pagamento</p>
      </div>

<div className="order-summary">
        <h3>Resumo do Pedido</h3>
        <div className="items-list">
          {cart.map(item => (
            <div key={item.id} className="order-item">
              <img src={item.img} alt={item.name} className="order-item-img" />
              <div className="order-item-details">
                <span className="order-item-name">{item.name}</span>
                <span className="order-item-qty">Qtd: {item.quantity}</span>
              </div>
              <span className="order-item-price">
                R$ {(parseFloat(item.price.replace('R$ ', '').replace(',', '.')) * item.quantity).toFixed(2).replace('.', ',')}
              </span>
            </div>
          ))}
        </div>
        <div className="summary-row">
          <span>Subtotal ({cart.length} itens):</span>
          <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
        </div>
        {discount > 0 && (
          <div className="summary-row discount">
            <span>🤑 Desconto Pix (10%):</span>
            <span>- R$ {discount.toFixed(2).replace('.', ',')}</span>
          </div>
        )}
        {deliveryFee > 0 && (
          <div className="summary-row">
            <span>Entrega:</span>
            <span>+ R$ {deliveryFee.toFixed(2).replace('.', ',')} ({selectedDeliverySlot.time})</span>
          </div>
        )}
        <div className="summary-row total">
          <span>Total:</span>
          <span>R$ {total.toFixed(2).replace('.', ',')}</span>
        </div>
      </div>

      <div className="payment-section">
        <h3>Forma de Pagamento</h3>
        <div className="payment-options">
          {paymentOptions.map(option => (
            <div 
              key={option.id}
              className={`payment-option ${selectedPayment === option.id ? 'selected' : ''}`}
              onClick={() => setSelectedPayment(option.id)}
            >
              <span className="payment-icon">{option.icon}</span>
              <div className="payment-details">
                <h4>{option.title}</h4>
                <p>{option.description}</p>
              </div>
              {selectedPayment === option.id && <span className="checkmark">✅</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="checkout-actions">
        <Button variant="secondary" onClick={() => window.location.hash = '#carrinho'}>
          Voltar ao Carrinho
        </Button>
        <Button onClick={handlePayment} disabled={!selectedPayment}>
          Confirmar Pagamento R$ {total.toFixed(2).replace('.', ',')}
        </Button>
      </div>
    </div>
  );
}

export default Pagamentos;

