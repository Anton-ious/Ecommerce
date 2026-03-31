import React, { useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";
import { ProductContext } from "../context/ProductContext";
import "../pages/ProductCard.css";

export default function ProductCard({ image, title, price, description, id }) {
  const [already, setAlready] = useState(false);
  const { prod_cart, addToCart } = useContext(ProductContext);

  function L_W_S(id) {
    // Show quantity dialog before adding
    Swal.fire({
      title: "How many items?",
      input: "number",
      inputValue: 1,
      inputAttributes: {
        min: 1,
        max: 100,
        step: 1,
      },
      confirmButtonText: "Add to Cart",
      confirmButtonColor: "#0d6efd",
      cancelButtonText: "Cancel",
      showCancelButton: true,
      preConfirm: (quantity) => {
        const qty = parseInt(quantity);
        if (!qty || qty < 1 || qty > 100) {
          Swal.showValidationMessage("Please enter a valid quantity (1-100)");
          return false;
        }
        return qty;
      },
    }).then((result) => {
      if (result.isConfirmed) {
        addToCart(id, result.value);
        setAlready(true);
        Swal.fire({
          icon: "success",
          title: "Added to Cart!",
          text: `${result.value} x ${title} has been added.`,
          confirmButtonColor: "#0d6efd",
        });
      }
    });
  }

  function locate(id) {
    window.location.href = `/products/${id}`;
  }

  // Check if product already in cart
  useEffect(() => {
    const isInCart = prod_cart.some((item) => item.id === id);
    setAlready(isInCart);
  }, [prod_cart, id]);

  return (
    <article className="product-card card h-100">
      <div className="card-media">
        <img className="card-img-top" src={image} alt={title} />
        <div className="price-badge">${Number(price).toFixed(2)}</div>
      </div>
      <div className="card-body d-flex flex-column">
        <h4 className="card-title">{title}</h4>
        <p className="card-text">{description}</p>
        <div className="card-footer">
          <div className="actions d-flex gap-3 justify-content-center">
            <button
              className="btn btn-outline-primary btn-sm px-2"
              aria-label={`View details for ${title}`}
              onClick={() => locate(id)}
            >
              See details
            </button>
            <button
              className="btn btn-primary btn-sm px-2"
              aria-label={`Add ${title} to cart`}
              onClick={() => L_W_S(id)}
              disabled={already}
            >
              {already ? "In Cart" : "Add to cart"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductCardDetails({ product }) {
  const { prod_cart, addToCart } = useContext(ProductContext);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Check if product already in cart
  useEffect(() => {
    const isInCart = prod_cart.some((item) => item.id === product.id);
    setAdded(isInCart);
  }, [prod_cart, product.id]);

  function handleAddToCart() {
    if (quantity > 0) {
      addToCart(product.id, quantity);
      Swal.fire({
        icon: "success",
        title: "Added to Cart!",
        text: `${quantity} x ${product.title} has been added.`,
        confirmButtonColor: "#0d6efd",
      });
      setQuantity(1);
    }
  }

  return (
    <>
      <div className="row g-4 align-items-start">
        <div className="col-md-5">
          <div className="product-image">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
            />
          </div>
        </div>
        <div className="col-md-6 product-info">
          <h2 className="product-title">{product.title}</h2>
          <p className="text-muted mb-2">
            <span className="badge bg-secondary category-badge">
              {product.category?.name || "Uncategorized"}
            </span>
          </p>
          <div className="d-flex align-items-center my-3">
            <div className="price me-3">
              ${Number(product.price).toFixed(2)}
            </div>
            {product.rating?.rate && (
              <div className="rating text-muted">
                ⭐ {product.rating.rate} ({product.rating.count})
              </div>
            )}
          </div>

          <p className="description">{product.description}</p>

          <div className="actions d-flex align-items-center gap-3 mt-4">
            <div className="quantity-selector">
              <label htmlFor="quantity">Quantity:</label>
              <input
                type="number"
                id="quantity"
                min="1"
                max="100"
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                }
                className="quantity-input"
              />
            </div>
            <button
              className="btn btn-primary btn-md"
              onClick={handleAddToCart}
              aria-label={`Add ${quantity} ${product.title} to cart`}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function ProductCartDetails({ product, quantity = 1 }) {
  const { setProductCart } = useContext(ProductContext);

  function remove(id) {
    // Remove product from cart by filtering out the entry with this product id
    setProductCart((prev) => prev.filter((item) => item.id !== id));

    Swal.fire({
      icon: "success",
      title: "Removed from Cart",
      text: `${product.title} has been removed.`,
      confirmButtonColor: "#0d6efd",
    });
  }

  return (
    <>
      <div className="row g-4 align-items-start cart-row">
        <div className="col-md-5">
          <div className="product-image">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid cart-img"
            />
          </div>
        </div>
        <div className="col-md-6 product-info">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h2 className="product-title">{product.title}</h2>
              <p className="text-muted mb-2">
                <span className="badge bg-secondary category-badge">
                  {product.category?.name || "Uncategorized"}
                </span>
              </p>
            </div>
            <span className="quantity-badge badge bg-primary">
              Qty: {quantity}
            </span>
          </div>
          <div className="d-flex align-items-center my-3">
            <div className="price me-3">
              ${Number(product.price).toFixed(2)} each
            </div>
            {product.rating?.rate && (
              <div className="rating text-muted">
                ⭐ {product.rating.rate} ({product.rating.count})
              </div>
            )}
          </div>

          <p className="description">{product.description}</p>

          <div className="actions d-flex align-items-center gap-3 mt-4">
            <div className="cart-item-total fw-bold">
              Total: ${(product.price * quantity).toFixed(2)}
            </div>
            <button
              onClick={() => remove(product.id)}
              className="btn btn-outline-danger btn-md remove-btn"
              aria-label={`Remove ${product.title} from cart`}
            >
              Remove from Cart
            </button>
          </div>
        </div>
      </div>
      <hr />
    </>
  );
}
