import React, { useState, useEffect } from 'react'
import CategoryCard from '../../components/CategoryCard'
import ContactSection from '../../components/ContactSection'
import styles from './CategoriesPage.module.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export default function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/categories/all`)
      .then(res => res.json())
      .then(data => {
        setCategories(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className={styles.page}>
      <section className={styles.section}>
        <div className={styles.container}>
          <h1 className={styles.title}>Categories</h1>

          {loading ? (
            <div className={styles.loading}>Loading...</div>
          ) : (
            <div className={styles.grid}>
              {categories.map(category => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
