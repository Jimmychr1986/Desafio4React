import React, { useState } from 'react';
import { pizzaCart } from './Pizzas';

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((Pizza) => {
      if (Pizza.id === id) {
        return { ...Pizza, count: Pizza.count + 1 };
      }
      return Pizza;
    });
    setCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart.map((Pizza) => {
      if (Pizza.id === id) {
        return { ...Pizza, count: Pizza.count - 1 };
      }
      return Pizza;
    });

    const finalCart = updatedCart.filter((Pizza) => {
      if (Pizza.count > 0) {
        return true;
      }
      return false;
    });

    setCart(finalCart);
  };

  const totalCart = cart.reduce((total, Pizza) => total + (Pizza.price * Pizza.count), 0);

  return (
    <div className="container my-5 shadow p-4 rounded bg-white" style={{ maxWidth: '600px' }}>
      <h3 className="fw-bold mb-4 text-dark text-center">Detalles del pedido:</h3>
      
      {cart.length === 0 ? (
        <p className="text-center text-muted">Tu carrito está vacío.</p>
      ) : (
        <div>
          {cart.map((Pizza) => (
            <div key={Pizza.id} className="d-flex align-items-center justify-content-between border-bottom py-3">
              <div className="d-flex align-items-center gap-3">
                <img 
                  src={Pizza.img} 
                  alt={Pizza.name} 
                  style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                />
                <div>
                  <h5 className="mb-0 fw-bold text-capitalize">{Pizza.name}</h5>
                  <small className="text-muted">
                    ${Pizza.price.toLocaleString('es-CL')} c/u
                  </small>
                </div>
              </div>

              <div className="d-flex align-items-center gap-2">
                <button 
                  className="btn btn-sm btn-outline-danger px-2 py-1"
                  onClick={() => decreaseQuantity(Pizza.id)}
                >
                  -
                </button>
                <span className="fw-bold px-2">{Pizza.count}</span>
                <button 
                  className="btn btn-sm btn-outline-primary px-2 py-1"
                  onClick={() => increaseQuantity(Pizza.id)}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <div className="mt-4 pt-3 border-top text-center text-md-start d-md-flex justify-content-between align-items-center">
            <h2 className="fw-bold text-dark m-0">
              Total: ${totalCart.toLocaleString('es-CL')}
            </h2>
            <button className="btn btn-dark mt-3 mt-md-0 px-4 fw-bold">
              Pagar 
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;