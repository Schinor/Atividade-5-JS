import React from 'react';

const CartModal = ({ isOpen, onClose, cart, onRemove, onCheckout }) => {
  if (!isOpen) return null;

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>&times;</button>
        <h2>Seu Carrinho</h2>
        <ul id="cart-items-list">
          {cart.length === 0 ? (
            <li style={{ textAlign: 'center', padding: '1rem', color: '#666' }}>O carrinho está vazio.</li>
          ) : (
            cart.map((item, index) => (
              <li key={index} className="cart-item">
                <div className="cart-item-info">
                  <span>{item.name}</span>
                  <strong>R$ {item.price.toFixed(2).replace('.', ',')}</strong>
                </div>
                <button className="btn-remove" onClick={() => onRemove(index)}>Remover</button>
              </li>
            ))
          )}
        </ul>
        <div className="cart-total">
          Total: <strong>R$ <span id="cart-total-value">{total.toFixed(2).replace('.', ',')}</span></strong>
        </div>
        <button className="btn-checkout" onClick={onCheckout}>Finalizar Pedido</button>
      </div>
    </div>
  );
};

export default CartModal;
