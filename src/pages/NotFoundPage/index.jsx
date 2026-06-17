import React from 'react'
import { useNavigate } from 'react-router-dom'
import ContactSection from '../../components/ContactSection'
import styles from './NotFoundPage.module.css'
import sha from '../../assets/images/sha.png'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.block}>
            <div className={styles.code}>
              <span className={styles.num}>4</span>
              <img src={sha} alt="cactus" className={styles.cactus} />
              <span className={styles.num}>4</span>
            </div>

            <h1 className={styles.title}>Page Not Found</h1>
            <p className={styles.description}>
              We're sorry, the page you requested could not be found.<br />
              Please go back to the homepage.
            </p>

            <button
              className={styles.homeBtn}
              onClick={() => navigate('/')}
            >
              Go Home
            </button>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
