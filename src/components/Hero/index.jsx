import React from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Hero.module.css'
import homeImg from '../../assets/images/home.jpg'

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section className={styles.hero}>
      <img src={homeImg} alt="Garden Products" className={styles.heroImg} />
      <div className={styles.overlay}>
        <h1 className={styles.title}>
          Amazing Discounts<br />on Garden Products!
        </h1>
        <button
          className={styles.checkBtn}
          onClick={() => navigate('/sale')}
        >
          Check out
        </button>
      </div>
    </section>
  )
}
