import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import styles from './ProductCard.module.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const hasDiscount = product.discont_price !== null && product.discont_price !== undefined
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discont_price) / product.price) * 100)
    : 0
  const finalPrice = hasDiscount ? product.discont_price : product.price

  const handleAddToCart = (e) => {
    e.stopPropagation()
    dispatch(addToCart({
      ...product,
      image: `${API_URL}${product.image}`,
      quantity: 1
    }))
  }

  return (
    <div
      className={styles.card}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className={styles.imageWrapper}>
        <img
          src={`${API_URL}${product.image}`}
          alt={product.title}
          className={styles.image}
        />
        {hasDiscount && discountPercent > 0 && (
          <span className={styles.badge}>-{discountPercent}%</span>
        )}
        <button
          className={styles.addBtn}
          onClick={handleAddToCart}
        >
          Add to cart
        </button>
      </div>

      <div className={styles.info}>
        <p className={styles.title}>{product.title}</p>
        <div className={styles.prices}>
          <span className={styles.newPrice}>${finalPrice}</span>
          {hasDiscount && (
            <span className={styles.oldPrice}>${product.price}</span>
          )}
        </div>
      </div>
    </div>
  )
}
