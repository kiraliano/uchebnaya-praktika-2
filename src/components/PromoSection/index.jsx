import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import styles from './PromoSection.module.css'
import inst from '../../assets/images/inst.png'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export default function PromoSection() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = async (data) => {
    try {
      await fetch(`${API_URL}/sale/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
    } catch (e) {
      // handle silently
    }
    setSubmitted(true)
    reset()
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.greenBox}>
          <h2 className={styles.heading}>5% off on the first order</h2>

          <div className={styles.content}>
            <div className={styles.imageBlock}>
              <img src={inst} alt="Garden tools" className={styles.toolsImg} />
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className={styles.form}
              noValidate
            >
              <input
                type="text"
                placeholder="Name"
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                {...register('name', { required: 'Name is required' })}
              />
              <input
                type="tel"
                placeholder="Phone number"
                className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                {...register('phone', { required: 'Phone is required' })}
              />
              <input
                type="email"
                placeholder="Email"
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                {...register('email', { required: 'Email is required' })}
              />
              <button
                type="submit"
                className={styles.submitBtn}
                disabled={submitted}
              >
                {submitted ? 'Request Submitted' : 'Get a discount'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
