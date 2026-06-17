import React from 'react'
import Hero from '../../components/Hero'
import ProductList from '../../components/ProductList'
import PromoSection from '../../components/PromoSection'
import SaleSection from '../../components/SaleSection'
import ContactSection from '../../components/ContactSection'
import styles from './HomePage.module.css'

export default function HomePage() {
  return (
    <main className={styles.page}>
      <Hero />
      <ProductList />
      <PromoSection />
      <SaleSection />
      <ContactSection />
    </main>
  )
}
