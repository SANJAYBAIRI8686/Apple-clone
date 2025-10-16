'use client'

import Image from 'next/image'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import styles from './IphonePage.module.css'

export default function IPhonePage() {
  const devices = [
    { name: 'iPhone 17 Pro', image: '/apple iphone/h1.png' },
    { name: 'iPhone Air', image: '/apple iphone/h2.png' },
    { name: 'iPhone 17', image: '/apple iphone/h3.png' },
    { name: 'iPhone 16', image: '/apple iphone/h4.png' },
    { name: 'iPhone 16e', image: '/apple iphone/h5.png' },
    { name: 'Compare', image: '/apple iphone/h6.png' },
    { name: 'Accessories', image: '/apple iphone/h7.png' },
    { name: 'Shop', image: '/apple iphone/h8.png' },
    { name: 'iOS', image: '/apple iphone/h9.png' },
  ]

  const products = [
    {
      name: 'iPhone 17 Pro',
      image: '/apple iphone/1.jpg.jpeg',
      description: 'Innovative design for ultimate performance and battery life.',
      price: 'From $1099'
    },
    {
      name: 'iPhone Air',
      image: '/apple iphone/2.jpg.jpeg',
      description: 'The thinnest iPhone ever. With the power of pro inside.',
      price: 'From $999'
    },
    {
      name: 'iPhone 17',
      image: '/apple iphone/3.jpg.jpeg',
      description: 'Even more delightful. Even more durable.',
      price: 'From $799'
    },
    {
      name: 'iPhone 16',
      image: '/apple iphone/4.jpg.jpeg',
      description: 'Amazing performance. Durable design.',
      price: 'From $699'
    },
    {
      name: 'iPhone 16e',
      image: '/apple iphone/5.jpg.jpeg',
      description: 'Everything you love. Including the price.',
      price: 'From $599'
    }
  ]

  return (
    <div className={styles.container}>
      <Header />
      
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContainer}>
          <h1 className={styles.heroTitle}>iPhone</h1>
          <div className={styles.deviceList}>
            {devices.map((device, index) => (
              <div key={index} className={styles.deviceItem}>
                <div className={styles.deviceImage}>
                  <Image
                    src={device.image}
                    alt={device.name}
                    fill
                    className={styles.deviceImageElement}
                  />
                </div>
                <span className={styles.deviceName}>{device.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore the lineup */}
      <section className={styles.lineupSection}>
        <h2 className={styles.lineupTitle}>Explore the lineup</h2>
        
        <div className={styles.productsContainer}>
          {products.map((product, index) => (
            <div key={index} className={styles.productItem}>
              <div className={styles.productCard}>
                <div className={styles.productImage}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={styles.productImageElement}
                  />
                </div>
              </div>
              
              <div className={styles.productText}>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.productDescription}>{product.description}</p>
                <p className={styles.productPrice}>{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}


