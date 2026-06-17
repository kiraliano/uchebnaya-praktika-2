import React from 'react'
import styles from './ContactSection.module.css'

export default function ContactSection() {
  return (
    <section className={styles.contactSection}>
      <div className={styles.container}>
        
        <h2 className={styles.title}>Contact</h2>

        {/* Сетка из 4 серых блоков */}
        <div className={styles.infoGrid}>
          
          {/* Блок 1: Телефон */}
          <div className={styles.infoBox}>
            <h3 className={styles.boxTitle}>Phone</h3>
            <a href="tel:+7 (499) 350-66-04" className={styles.boxLink}>
             +7 (499) 350-66-04
            </a>
          </div>

          {/* Блок 2: Соцсети */}
          <div className={styles.infoBox}>
            <h3 className={styles.boxTitle}>Socials</h3>
            <div className={styles.socialLinks}>
              <a 
                href="https://www.instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/174/174855.png" 
                  alt="Instagram" 
                  className={styles.socialIcon}
                />
              </a>
              <a 
                href="https://wa.me/499999999999" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/733/733585.png" 
                  alt="WhatsApp" 
                  className={styles.socialIcon}
                />
              </a>
            </div>
          </div>

          {/* Блок 3: Адрес */}
          <div className={styles.infoBox}>
            <h3 className={styles.boxTitle}>Address</h3>
            <p className={styles.boxText}>
              Dubininskaya Ulitsa, 96, Moscow, Russia, 115093
            </p>
          </div>

          {/* Блок 4: Часы работы */}
          <div className={styles.infoBox}>
            <h3 className={styles.boxTitle}>Working Hours</h3>
            <p className={styles.boxText}>24 hours a day</p>
          </div>

        </div>

        {/* Карта внизу на всю ширину */}
        <div className={styles.mapWrapper}>
          <iframe
            src="https://yandex.ru/map-widget/v1/?um=constructor%3A4c7fa219dce9d90e60705838ce0348a16db371d0f9b5c77be3a003ac38df9cb3&amp;source=constructor"
            width="100%"
            height="100%"
            frameBorder="0"
            title="Yandex Map"
            className={styles.map}
          ></iframe>
        </div>

      </div>
    </section>
  )
}