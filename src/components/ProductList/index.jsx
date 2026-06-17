import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import CategoryCard from '../CategoryCard'
import styles from './ProductList.module.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export default function ProductList() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/categories/all`)
      .then(res => res.json())
      .then(data => {
        setCategories(data.slice(0, 4))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return <div className={styles.loading}>Loading...</div>

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Categories</h2>
          <Link to="/categories" className={styles.allLink}>All categories</Link>
        </div>

        <div className={styles.grid}>
          {categories.map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
