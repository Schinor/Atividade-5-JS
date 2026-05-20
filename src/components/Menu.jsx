import React from 'react';
import PizzaCard from './PizzaCard';

const pizzas = [
  {
    id: 1,
    name: 'Pizza clássica',
    description: 'Uma deliciosa pizza de peperoni a moda americana. Composta por um delicioso queijo, molho de tomate, com massa de fermentação natural e peproni do chefe, tudo nesta pizza foi pensado para te dar agua na boca...',
    price: 45.00,
    image: 'pizza1.jpg'
  },
  {
    id: 2,
    name: 'Pizza à Moda do Cliente',
    description: 'Uma deliciosa pizza composta pelos ingredientes escolhidos pelo próprio cliente, ao todo, pode-se escolher 10 ingredientes para serem incorporados.',
    price: 55.00,
    image: 'pizza-fitavur.jpg'
  },
  {
    id: 3,
    name: 'Pizza à Moda do Chefe',
    description: 'Uma deliciosa pizza composta pelos ingredientes escolhidos pelo próprio chefe, dizem que ela varia de acordo com o chefe do dia e o quanto ele gosta de você...',
    price: 50.00,
    image: 'pizza-3.jpg'
  }
];

const Menu = ({ onOrder }) => {
  return (
    <main id="home" className="main-content">
      <h1 id="menu" className="main-title">Menu</h1>
      <section className="menu-grid" aria-label="Opções de Pizza">
        {pizzas.map(pizza => (
          <PizzaCard key={pizza.id} pizza={pizza} onOrder={onOrder} />
        ))}
      </section>
    </main>
  );
};

export default Menu;
