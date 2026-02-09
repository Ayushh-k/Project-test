import { useState } from "react";

const products = [
  { id: 1, name: "Mobile", price: 15000 },
  { id: 2, name: "Fridge", price: 10000 },
  { id: 3, name: "AC", price: 30000 }
];

export default function ProductDashboard() {
  const [cart, setCart] = useState([]);

  const toggleCart = (product) => {
    if (cart.includes(product.id)) {
      setCart(cart.filter(id => id !== product.id));
    } else {
      setCart([...cart, product.id]);
    }
  };

  const total = cart.reduce((sum, id) => {
    const product = products.find(p => p.id === id);
    return sum + product.price;
  }, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Dashboard</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>
                <button onClick={() => toggleCart(product)}>
                  {cart.includes(product.id)
                    ? "Remove from Cart"
                    : "Add to Cart"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total: {total}</h3>
    </div>
  );
}
