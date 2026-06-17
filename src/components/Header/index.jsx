import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import styles from './Header.module.css'
import logo from '../../assets/images/logo.png'
import basket from '../../assets/images/basket.png'

export default function Header() {
  const cartItems = useSelector(state => state.cart.items)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logoLink}>
          <img src={logo} alt="Garden Shop Logo" className={styles.logoImg} />
        </Link>

        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
          >
            Main Page
          </NavLink>
          <NavLink
            to="/categories"
            className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
          >
            Categories
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
          >
            All products
          </NavLink>
          <NavLink
            to="/sale"
            className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
          >
            All sales
          </NavLink>
        </nav>

        <Link to="/cart" className={styles.basketLink}>
          <div className={styles.basketWrap}>
            <img src={basket} alt="Cart" className={styles.basketIcon} />
            {totalItems > 0 && (
              <span className={styles.basketCount}>{totalItems}</span>
            )}
          </div>
        </Link>
      </div>
    </header>
  )
}
