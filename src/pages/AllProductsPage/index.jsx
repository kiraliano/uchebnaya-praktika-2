import React, { useState, useEffect, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchAllProducts } from '../../store/slices/productsSlice'
import ProductCard from '../../components/ProductCard'
import ProductFilters from '../../components/ProductFilters'
import ContactSection from '../../components/ContactSection'
import styles from './AllProductsPage.module.css'

export default function AllProductsPage() {
  const dispatch = useDispatch()
  const { items: products, status } = useSelector(state => state.products)

  const [priceFrom, setPriceFrom] = useState('')
  const [priceTo, setPriceTo] = useState('')
  const [showDiscounted, setShowDiscounted] = useState(false)
  const [sortBy, setSortBy] = useState('default')

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchAllProducts())
    }
  }, [dispatch, status])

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

  return (
    <div className={styles.page}>
      <section className={styles.section}>
        <div className={styles.container}>
          <h1 className={styles.title}>All products</h1>

          <ProductFilters
            priceFrom={priceFrom} setPriceFrom={setPriceFrom}
            priceTo={priceTo} setPriceTo={setPriceTo}
            showDiscounted={showDiscounted} setShowDiscounted={setShowDiscounted}
            sortBy={sortBy} setSortBy={setSortBy}
          />

          {status === 'loading' && <div className={styles.loading}>Loading...</div>}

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
