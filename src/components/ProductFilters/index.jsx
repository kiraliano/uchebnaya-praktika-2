import React from 'react'
import styles from './ProductFilters.module.css'

export default function ProductFilters({
  priceFrom, setPriceFrom,
  priceTo, setPriceTo,
  showDiscounted, setShowDiscounted,
  sortBy, setSortBy,
  showDiscountFilter = true
}) {
  return (
    <div className={styles.filters}>
      <div className={styles.filterGroup}>
        <label className={styles.label}>Price</label>
        <div className={styles.priceInputs}>
          <input
            type="number"
            placeholder="from"
            value={priceFrom}
            onChange={e => setPriceFrom(e.target.value)}
            className={styles.priceInput}
          />
          <input
            type="number"
            placeholder="to"
            value={priceTo}
            onChange={e => setPriceTo(e.target.value)}
            className={styles.priceInput}
          />
        </div>
      </div>

      {showDiscountFilter && (
        <div className={styles.filterGroup}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={showDiscounted}
              onChange={e => setShowDiscounted(e.target.checked)}
              className={styles.checkbox}
            />
            Discounted items
          </label>
        </div>
      )}

      <div className={styles.filterGroup}>
        <label className={styles.label}>Sorted</label>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className={styles.select}
        >
          <option value="default">by default</option>
          <option value="newest">newest</option>
          <option value="price-asc">price: high-low</option>
          <option value="price-desc">price: low-high</option>
        </select>
      </div>
    </div>
  )
}
