import React from 'react';

const PizzaCard = ({ pizza, onOrder }) => {
  return (
    <article className="pizza-card">
      <img src={pizza.image} alt={`Imagem da ${pizza.name}`} className="pizza-img" />
      <h2 className="pizza-title">{pizza.name}</h2>
      <p className="pizza-description">{pizza.description}</p>
      <div className="pizza-footer">
        <span className="pizza-price">R$ {pizza.price.toFixed(2).replace('.', ',')}</span>
        <button 
          type="button" 
          className="btn-order" 
          onClick={() => onOrder(pizza)}
        >
          Order
        </button>
      </div>
    </article>
  );
};

export default PizzaCard;
