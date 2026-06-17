import React from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './CategoryCard.module.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export default function CategoryCard({ category }) {
  const navigate = useNavigate()

  return (
    <div
      className={styles.card}
      onClick={() => navigate(`/categories/${category.id}`)}
    >
      <div className={styles.imageWrapper}>
        <img
          src={`${API_URL}${category.image}`}
          alt={category.title}
          className={styles.image}
        />
      </div>
      <p className={styles.title}>{category.title}</p>
    </div>
  )
}
