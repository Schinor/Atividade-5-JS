import React from 'react';

const SummaryModal = ({ isOpen, onClose, cart, onConfirm }) => {
  if (!isOpen) return null;

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  // Agrupar itens repetidos
  const groupedItems = cart.reduce((acc, item) => {
    acc[item.name] = (acc[item.name] || { count: 0, price: item.price });
    acc[item.name].count++;
    return acc;
  }, {});

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>&times;</button>
        <h2>Resumo do Pedido</h2>
        <hr className="summary-divider" />
        <div id="summary-details">
          {Object.keys(groupedItems).map(name => (
            <div key={name} className="summary-item">
              <span>{groupedItems[name].count}x {name}</span>
              <span>R$ {(groupedItems[name].price * groupedItems[name].count).toFixed(2).replace('.', ',')}</span>
            </div>
          ))}
        </div>
        <hr className="summary-divider" />
        <div className="summary-total-info">
          <p>Total de itens: <span id="summary-quantity">{cart.length}</span></p>
          <p>Valor Total: <strong>R$ <span id="summary-total-value">{total.toFixed(2).replace('.', ',')}</span></strong></p>
        </div>
        <div className="modal-actions">
          <button className="btn-close-summary" onClick={onClose}>Cancelar</button>
          <button className="btn-confirm" onClick={onConfirm}>Confirmar Pedido</button>
        </div>
      </div>
    </div>
  );
};

export default SummaryModal;
