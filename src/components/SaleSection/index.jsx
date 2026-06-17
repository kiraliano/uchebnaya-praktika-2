import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import styles from './SaleSection.module.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export default function SaleSection() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [saleProducts, setSaleProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/products/all`)
      .then(res => res.json())
      .then(data => {
        const discounted = data.filter(p => p.discont_price !== null).slice(0, 4)
        setSaleProducts(discounted)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleAddToCart = (e, product) => {
    e.stopPropagation()
    dispatch(addToCart({ ...product, image: `${API_URL}${product.image}`, quantity: 1 }))
  }

  if (loading) return null

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Sale</h2>
          <Link to="/sale" className={styles.allLink}>All sales</Link>
        </div>

        <div className={styles.grid}>
          {saleProducts.map(product => {
            const discountPercent = Math.round(
              ((product.price - product.discont_price) / product.price) * 100
            )
            return (
              <div
                key={product.id}
                className={styles.card}
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={`${API_URL}${product.image}`}
                    alt={product.title}
                    className={styles.image}
                  />
                  <span className={styles.badge}>-{discountPercent}%</span>
                  <button
                    className={styles.addBtn}
                    onClick={(e) => handleAddToCart(e, product)}
                  >
                    Add to cart
                  </button>
                </div>

                <div className={styles.info}>
                  <p className={styles.cardTitle}>{product.title}</p>
                  <div className={styles.prices}>
                    <span className={styles.newPrice}>${product.discont_price}</span>
                    <span className={styles.oldPrice}>${product.price}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
