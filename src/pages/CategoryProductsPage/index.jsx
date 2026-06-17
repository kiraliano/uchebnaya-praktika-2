import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import ProductFilters from '../../components/ProductFilters'
import ContactSection from '../../components/ContactSection'
import styles from './CategoryProductsPage.module.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export default function CategoryProductsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [category, setCategory] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const [priceFrom, setPriceFrom] = useState('')
  const [priceTo, setPriceTo] = useState('')
  const [showDiscounted, setShowDiscounted] = useState(false)
  const [sortBy, setSortBy] = useState('default')

  useEffect(() => {
    setLoading(true)
    fetch(`${API_URL}/categories/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found')
        return res.json()
      })
      .then(data => {
        setCategory(data.category)
        setProducts(data.data || [])
        setLoading(false)
      })
      .catch(() => {
        navigate('/404')
      })
  }, [id, navigate])

  const displayedProducts = useMemo(() => {
    return products
      .filter(p => !priceFrom || p.price >= Number(priceFrom))
      .filter(p => !priceTo || p.price <= Number(priceTo))
      .filter(p => !showDiscounted || p.discont_price !== null)
      .slice()
      .sort((a, b) => {
        if (sortBy === 'price-asc') return (a.discont_price ?? a.price) - (b.discont_price ?? b.price)
        if (sortBy === 'price-desc') return (b.discont_price ?? b.price) - (a.discont_price ?? a.price)
        if (sortBy === 'newest') return b.id - a.id
        return 0
      })
  }, [products, priceFrom, priceTo, showDiscounted, sortBy])

  if (loading) return <div className={styles.loading}>Loading...</div>

  return (
    <div className={styles.page}>
      <section className={styles.section}>
        <div className={styles.container}>
          <h1 className={styles.title}>{category?.title || 'Category'}</h1>

          <ProductFilters
            priceFrom={priceFrom} setPriceFrom={setPriceFrom}
            priceTo={priceTo} setPriceTo={setPriceTo}
            showDiscounted={showDiscounted} setShowDiscounted={setShowDiscounted}
            sortBy={sortBy} setSortBy={setSortBy}
          />

          <div className={styles.grid}>
            {displayedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
