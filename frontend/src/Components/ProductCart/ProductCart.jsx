
import { Link } from "react-router-dom";
import "./ProductSection.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">

      <div className="product-image">
        {Number(product.stock) <= 0 && (
          <span className="sold-badge">
            Sold Out
          </span>
        )}

        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-name">
        {product.name}
      </div>

      <div className="product-colors">
        {product.colors?.map((color, index) => (
          <span
            key={index}
            className="color-dot"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      <div className="product-footer">

        <div className="product-price">
          ${Number(product.price).toFixed(2)}
        </div>

        <div className="product-actions">
          <Link
            to={`/products/${product._id || product.id}`}
            className="view-product"
          >
            View Product
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
