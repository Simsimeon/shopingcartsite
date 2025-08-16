import { PRODUCTS } from "../../product";
import { ShopContext } from "../../Context/ShopContext";
import { useContext } from "react";
import CardItem from "./CardItem";
import { useNavigate } from "react-router-dom";
import "./cart.css";
const Cart = () => {
  const { cartItems, getTotalCartAmount } = useContext(ShopContext);
  const totalAmount = getTotalCartAmount();
  const navigate = useNavigate();
  return (
    <div className="cart">
      <h1>Your Cart Items</h1>
      <div className="cartItems">
        {PRODUCTS.map((product) => {
          if (cartItems[product.id] !== 0) {
            return <CardItem key={product.id} data={product} />;
          }
        })}
      </div>
      {totalAmount > 0 ? (
        <div className="checkout">
          <p>SUBTOTAL: ${totalAmount}</p>
          <button onClick={() => navigate("/")}>continue shoping</button>
        </div>
      ) : (
        <h2>Your Cart Is Empty</h2>
      )}
    </div>
  );
};

export default Cart;
