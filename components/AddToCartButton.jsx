'use client';

import { useState } from 'react';

const CART_STORAGE_KEY = 'mini-store-cart';

export default function AddToCartButton({ product }) {
  const [added, setAdded] = useState(false);

  function addToCart() {
    try {
      const savedCart = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || '[]');
      const cart = Array.isArray(savedCart) ? savedCart : [];
      const existingItem = cart.find((item) => String(item.id) === String(product.id));

      if (existingItem) {
        existingItem.quantity = (Number(existingItem.quantity) || 1) + 1;
      } else {
        cart.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }

      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      window.dispatchEvent(new Event('mini-store-cart-updated'));
      setAdded(true);
    } catch {
      setAdded(false);
    }
  }

  return (
    <>
      <button
        className="add-to-cart"
        type="button"
        onClick={addToCart}
        disabled={added}
      >
        {added ? 'Added to cart' : 'Add to cart'}
      </button>
      <span className="visually-hidden" aria-live="polite">
        {added ? \`\${product.title} added to your cart.\` : ''}
      </span>
    </>
  );
}
