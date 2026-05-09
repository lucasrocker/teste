import React from 'react';
import './conta.css';

function Conta() {
  return (
    <div className="conta-page">
      <div className="conta-header">
        <h1>Minha Conta</h1>
        <p>Gerencie seus dados e pedidos</p>
      </div>

      <div className="conta-grid">
        <div className="conta-card perfil-card">
          <h3>Dados Pessoais</h3>
          <div className="perfil-info">
            <div className="info-row">
              <label>Nome:</label>
              <span>Lucas Souza Bueno</span>
            </div>
            <div className="info-row">
              <label>Email:</label>
              <span>lucas@supermercado.com</span>
            </div>
            <div className="info-row">
              <label>Telefone:</label>
              <span>(11) 99999-9999</span>
            </div>
            <div className="info-row">
              <label>CPF:</label>
              <span>123.456.789-00</span>
            </div>
          </div>
          <button className="edit-btn">Editar Dados</button>
        </div>

        <div className="conta-card enderecos-card">
          <h3>Endereços</h3>
          <div className="endereco-item">
            <h4>Casa</h4>
            <p>Rua das Flores, 123<br />Centro, São Paulo - SP<br />CEP: 01234-567</p>
            <div className="endereco-actions">
              <button className="small-btn">Editar</button>
              <button className="small-btn danger">Remover</button>
            </div>
          </div>
          <button className="add-btn">+ Novo Endereço</button>
        </div>

        <div className="conta-card pedidos-card">
          <h3>Meus Pedidos</h3>
          <div className="pedidos-list">
            <div className="pedido-item">
              <div className="pedido-header">
                <span>#1001</span>
                <span className="pedido-status entregue">Entregue</span>
              </div>
              <div className="pedido-date">15/10/2024 - R$ 89,90</div>
              <div className="pedido-items">3 itens</div>
            </div>
            <div className="pedido-item">
              <div className="pedido-header">
                <span>#1000</span>
                <span className="pedido-status pendente">Pendente</span>
              </div>
              <div className="pedido-date">14/10/2024 - R$ 156,50</div>
              <div className="pedido-items">5 itens</div>
            </div>
          </div>
          <button className="view-more">Ver todos os pedidos</button>
        </div>
      </div>
    </div>
  );
}

export default Conta;

