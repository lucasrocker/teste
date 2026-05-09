import React, { useState } from 'react';
import './entregas.css';

const deliverySlots = [
  { time: '09:00 - 11:00', fee: 5.00, available: true },
  { time: '11:00 - 13:00', fee: 5.00, available: true },
  { time: '13:00 - 15:00', fee: 6.00, available: true },
  { time: '15:00 - 17:00', fee: 5.00, available: true },
  { time: '17:00 - 19:00', fee: 7.00, available: true },
  { time: '19:00 - 21:00', fee: 8.00, available: true }
];

function Entregas({ onSelectSlot, selectedSlot }) {
  const [selected, setSelected] = useState(selectedSlot || '');

  const handleSlotSelect = (slot) => {
    setSelected(slot.time);
    onSelectSlot(slot);
    localStorage.setItem('selectedDeliverySlot', JSON.stringify(slot));
  };

  return (
    <div className="entregas-section">
      <h3>Escolha o Horário de Entrega</h3>
      <p>Selecione o melhor horário para recebermos seu pedido</p>
      <div className="delivery-slots">
        {deliverySlots.map(slot => (
          <div 
            key={slot.time}
            className={`delivery-slot ${selected === slot.time ? 'selected' : ''} ${!slot.available ? 'disabled' : ''}`}
            onClick={() => slot.available && handleSlotSelect(slot)}
          >
            <div className="slot-time">{slot.time}</div>
            <div className="slot-fee">+ R$ {slot.fee.toFixed(2).replace('.', ',')}</div>
            {!slot.available && <span className="unavailable">Indisponível</span>}
            {selected === slot.time && <span className="selected-icon">✅</span>}
          </div>
        ))}
      </div>
      {selected && (
        <div className="selected-delivery">
          <strong>Horário selecionado:</strong> {selected} (R$ {deliverySlots.find(s => s.time === selected).fee.toFixed(2).replace('.', ',')})
        </div>
      )}
    </div>
  );
}

export default Entregas;

