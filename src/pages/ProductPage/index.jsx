import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import ContactSection from '../../components/ContactSection'
import styles from './ProductPage.module.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setLoading(true)
    setNotFound(false)
    fetch(`${API_URL}/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found')
        return res.json()
      })
      .then(data => {
        const item = Array.isArray(data) ? data[0] : data
        if (!item) {
          setNotFound(true)
        } else {
          setProduct(item)
        }
        setLoading(false)
      })
      .catch(() => {
        setNotFound(true)
        setLoading(false)
      })
  }, [id])

  const handleAddToCart = () => {
    dispatch(addToCart({
      ...product,
      image: `${API_URL}${product.image}`,
      quantity
    }))
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return <div className={styles.loading}>Loading...</div>
  if (notFound) return <Navigate to="/404" replace />

  const hasDiscount = product.discont_price !== null && product.discont_price !== undefined
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discont_price) / product.price) * 100)
    : 0
  const finalPrice = hasDiscount ? product.discont_price : product.price

  return (
    <div className={styles.page}>
      <section className={styles.section}>
        <div className={styles.container}>

          <nav className={styles.breadcrumbs}>
            <span onClick={() => navigate('/')} className={styles.crumb}>Main page</span>
            <span className={styles.sep}>/</span>
            <span onClick={() => navigate('/categories')} className={styles.crumb}>Categories</span>
            <span className={styles.sep}>/</span>
            <span className={styles.crumbActive}>{product.title}</span>
          </nav>

          <div className={styles.content}>
            <div className={styles.imageBlock}>
              <div className={styles.imageWrapper}>
                <img
                  src={`${API_URL}${product.image}`}
                  alt={product.title}
                  className={styles.image}
                />
              </div>
            </div>

            <div className={styles.infoBlock}>
              <h1 className={styles.productTitle}>{product.title}</h1>

              <div className={styles.priceRow}>
                <span className={styles.currentPrice}>${finalPrice}</span>
                {hasDiscount && (
                  <>
                    <span className={styles.oldPrice}>${product.price}</span>
                    <span className={styles.badge}>-{discountPercent}%</span>
                  </>
                )}
              </div>

              <div className={styles.actions}>
                <div className={styles.qtyControl}>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span className={styles.qtyValue}>{quantity}</span>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => setQuantity(q => q + 1)}
                  >
                    +
                  </button>
                </div>

                <button
                  className={`${styles.addBtn} ${added ? styles.addBtnAdded : ''}`}
                  onClick={handleAddToCart}
                >
                  {added ? 'Added' : 'Add to cart'}
                </button>
              </div>

              <div className={styles.description}>
                <h3 className={styles.descTitle}>Description</h3>
                <p className={styles.descText}>{product.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
