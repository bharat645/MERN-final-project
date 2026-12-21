
import React, { useEffect, useRef, useState } from "react";
import { getProducts } from "../../services/api";
import ProductCard from "./ProductCart";
import "./ProductSection.css";

const ProductSection = ({
  category = "all",
  layout = "grid",
}) => {
  const rowRef = useRef(null);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeDrawer, setActiveDrawer] = useState("");
  const [availability, setAvailability] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  // Fetch products from MongoDB
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts();
        setProducts(data || []);
      } catch (err) {
        setError("Unable to load products. Please try again.");
        console.error("Product Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Category matching
  const categoryMap = {
    hoodies: "hoodie",
    hoodie: "hoodie",
    tees: "t-shirt",
    tshirts: "t-shirt",
    "t-shirts": "t-shirt",
    bags: "bag",
    bag: "bag",
  };

  const selectedCategory =
    categoryMap[category.toLowerCase()] ||
    category.toLowerCase();

  // Filter active products
  let filteredProducts = products.filter((product) => {
    const productCategory = product.category?.toLowerCase();

    const matchesCategory =
      selectedCategory === "all" ||
      productCategory === selectedCategory;

    const isActive =
      product.status?.toLowerCase() === "active";

    const inStock = Number(product.stock) > 0;

    const matchesAvailability =
      availability === "all" ||
      (availability === "in" && inStock) ||
      (availability === "out" && !inStock);

    const matchesMin =
      minPrice === "" ||
      Number(product.price) >= Number(minPrice);

    const matchesMax =
      maxPrice === "" ||
      Number(product.price) <= Number(maxPrice);

    return (
      isActive &&
      matchesCategory &&
      matchesAvailability &&
      matchesMin &&
      matchesMax
    );
  });

  // Sort products
  const sortFunctions = {
    featured: (a, b) => 0,
    relevant: (a, b) => 0,
    bestseller: (a, b) => 0,
    az: (a, b) => a.name.localeCompare(b.name),
    za: (a, b) => b.name.localeCompare(a.name),
    low: (a, b) => Number(a.price) - Number(b.price),
    high: (a, b) => Number(b.price) - Number(a.price),
  };

  filteredProducts = [...filteredProducts].sort(
    sortFunctions[sortBy]
  );

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "relevant", label: "Most relevant" },
    { value: "bestseller", label: "Best selling" },
    { value: "az", label: "Alphabetically, A-Z" },
    { value: "za", label: "Alphabetically, Z-A" },
    { value: "low", label: "Price, low to high" },
    { value: "high", label: "Price, high to low" },
  ];

  // Horizontal scroll
  const handleScroll = (direction) => {
    if (rowRef.current) {
      rowRef.current.scrollBy({
        left: direction === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  // Clear filters
  const clearFilters = () => {
    setAvailability("all");
    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <section className="product-section">

      {layout === "grid" && (
        <div className="product-toolbar">
          <span>{filteredProducts.length} Items</span>

          <div className="toolbar-buttons">
            <button
              className={activeDrawer === "filter" ? "active" : ""}
              onClick={() =>
                setActiveDrawer(
                  activeDrawer === "filter" ? "" : "filter"
                )
              }
            >
              FILTER BY
            </button>

            <button
              className={activeDrawer === "sort" ? "active" : ""}
              onClick={() =>
                setActiveDrawer(
                  activeDrawer === "sort" ? "" : "sort"
                )
              }
            >
              SORT BY
            </button>
          </div>
        </div>
      )}

      {/* Background Overlay */}
      {activeDrawer && (
        <div
          className="drawer-overlay"
          onClick={() => setActiveDrawer("")}
        ></div>
      )}

      {/* Filter / Sort Drawer */}
      <div
        className={`product-drawer ${
          activeDrawer ? "drawer-open" : ""
        }`}
      >
        <div className="drawer-header">
          <h3>
            {activeDrawer === "filter" ? "FILTER BY" : "SORT BY"}
          </h3>

          <button
            className="drawer-close"
            onClick={() => setActiveDrawer("")}
          >
            ×
          </button>
        </div>

        {activeDrawer === "filter" && (
          <div className="drawer-content">

            <div className="filter-group">
              <h4>Availability</h4>

              <label>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === "all"}
                  onChange={() => setAvailability("all")}
                />
                All products
              </label>

              <label>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === "in"}
                  onChange={() => setAvailability("in")}
                />
                In stock
              </label>

              <label>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === "out"}
                  onChange={() => setAvailability("out")}
                />
                Out of stock
              </label>
            </div>

            <div className="filter-group">
              <h4>Price</h4>
              <p className="price-description">
                Filter products by price
              </p>

              <div className="price-inputs">
                <div>
                  <span>$</span>
                  <input
                    type="number"
                    placeholder="From"
                    min="0"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                </div>

                <div>
                  <span>$</span>
                  <input
                    type="number"
                    placeholder="To"
                    min="0"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button
              className="clear-filter-btn"
              onClick={clearFilters}
            >
              CLEAR FILTERS
            </button>
          </div>
        )}

        {activeDrawer === "sort" && (
          <div className="drawer-content sort-options">
            {sortOptions.map((option) => (
              <label key={option.value}>
                <input
                  type="radio"
                  name="sort"
                  value={option.value}
                  checked={sortBy === option.value}
                  onChange={() => setSortBy(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className={layout === "row" ? "product-row-wrapper" : ""}>

        {layout === "row" && (
          <button
            className="row-arrow left-arrow"
            onClick={() => handleScroll("left")}
          >
            &#8249;
          </button>
        )}

        <div
          ref={rowRef}
          className={
            layout === "row" ? "product-row" : "product-grid"
          }
        >
          {loading ? (
            <p className="no-products">
              Loading products...
            </p>
          ) : error ? (
            <p className="no-products">
              {error}
            </p>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product._id || product.id}
                product={product}
              />
            ))
          ) : (
            <p className="no-products">
              No products found.
            </p>
          )}
        </div>

        {layout === "row" && (
          <button
            className="row-arrow right-arrow"
            onClick={() => handleScroll("right")}
          >
            &#8250;
          </button>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
