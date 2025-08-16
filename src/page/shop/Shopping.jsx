import { PRODUCTS } from "../../product";
import ProductCard from "./ProductCard";
import "./shop.css";
const Shopping = () => {
  return (
    <div className="shop">
      <div className="shopTitle">
        <h1>Gadget store</h1>
      </div>
      <div className="products">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} data={product} />
        ))}
      </div>
    </div>
  );
};

export default Shopping;
