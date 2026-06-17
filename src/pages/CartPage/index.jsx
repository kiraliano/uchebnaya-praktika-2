import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  removeFromCart,
  updateQuantity,
  clearCart
} from '../../store/slices/cartSlice'
import ContactSection from '../../components/ContactSection'
import styles from './CartPage.module.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export default function CartPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)
  const totalPrice = useSelector(state => state.cart.total)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const [showPopup, setShowPopup] = useState(false)
  const [orderDone, setOrderDone] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm()

  const handleOrder = async (formData) => {
    try {
      await fetch(`${API_URL}/order/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, products: cartItems })
      })
    } catch (e) {}
    setShowPopup(true)
  }

  const handleClosePopup = () => {
    setShowPopup(false)
    dispatch(clearCart())
    setOrderDone(true)
  }

  if (orderDone || cartItems.length === 0) {
    return (
      <div className={styles.page}>
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.emptyHeader}>
              <h1 className={styles.pageTitle}>Shopping cart</h1>
              <button
                className={styles.backLink}
                onClick={() => navigate('/')}
              >
                Back to the store
              </button>
            </div>
            <p className={styles.emptyText}>Looks like you have no items in your basket currently.</p>
            <button
              className={styles.continueBtn}
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </button>
          </div>
        </section>
        <ContactSection />
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <section className={styles.section}>
        <div className={styles.container}>

          <div className={styles.titleRow}>
            <h1 className={styles.pageTitle}>Shopping cart</h1>
            <button className={styles.backLink} onClick={() => navigate('/')}>
              Back to the store
            </button>
          </div>

          <div className={styles.cartLayout}>
            {/* Cart items */}
            <div className={styles.itemsList}>
              {cartItems.map(item => {
                const hasDiscount = item.discont_price !== null && item.discont_price !== undefined
                const finalPrice = hasDiscount ? item.discont_price : item.price
                const discountPercent = hasDiscount
                  ? Math.round(((item.price - item.discont_price) / item.price) * 100)
                  : 0

                return (
                  <div key={item.id} className={styles.cartItem}>
                    <div className={styles.itemImageWrapper}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className={styles.itemImage}
                      />
                    </div>

                    <div className={styles.itemBody}>
                      <h3 className={styles.itemTitle}>{item.title}</h3>

                      <div className={styles.itemControls}>
                        <div className={styles.qtyControl}>
                          <button
                            className={styles.qtyBtn}
                            onClick={() => dispatch(updateQuantity({ id: item.id, delta: -1 }))}
                          >
                            −
                          </button>
                          <span className={styles.qtyValue}>{item.quantity}</span>
                          <button
                            className={styles.qtyBtn}
                            onClick={() => dispatch(updateQuantity({ id: item.id, delta: 1 }))}
                          >
                            +
                          </button>
                        </div>

                        <div className={styles.itemPrices}>
                          <span className={styles.itemPrice}>${finalPrice * item.quantity}</span>
                          {hasDiscount && (
                            <span className={styles.itemOldPrice}>${item.price * item.quantity}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      className={styles.removeBtn}
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      ✕
                    </button>
                  </div>
                )
              })}
            </div>

            {/* Order details */}
            <div className={styles.orderPanel}>
              <h2 className={styles.orderTitle}>Order details</h2>
              <p className={styles.orderItems}>{totalItems} items</p>

              <div className={styles.orderTotal}>
                <span>Total</span>
                <span className={styles.totalAmount}>${totalPrice.toFixed(2)}</span>
              </div>

              <form
                onSubmit={handleSubmit(handleOrder)}
                className={styles.orderForm}
                noValidate
              >
                <input
                  type="text"
                  placeholder="Name"
                  className={`${styles.formInput} ${errors.name ? styles.formInputError : ''}`}
                  {...register('name', { required: true })}
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  className={`${styles.formInput} ${errors.phone ? styles.formInputError : ''}`}
                  {...register('phone', { required: true })}
                />
                <input
                  type="email"
                  placeholder="Email"
                  className={`${styles.formInput} ${errors.email ? styles.formInputError : ''}`}
                  {...register('email', { required: true })}
                />
                <button type="submit" className={styles.orderBtn}>
                  Order
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Success popup */}
      {showPopup && (
        <div className={styles.popupOverlay}>
          <div className={styles.popup}>
            <button className={styles.popupClose} onClick={handleClosePopup}>✕</button>
            <h2 className={styles.popupTitle}>Congratulations!</h2>
            <p className={styles.popupText}>
              Your order has been successfully placed on the website.
            </p>
            <p className={styles.popupSub}>
              A manager will contact you shortly to confirm your order.
            </p>
          </div>
        </div>
      )}

      <ContactSection />
    </div>
  )
}
