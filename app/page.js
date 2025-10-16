import Image from 'next/image'
import Header from '../components/Header'
import Footer from '../components/Footer'
import styles from './HomePage.module.css'

export default function HomePage() {
  return (
    <div className={styles.container}>
      <Header />
      
      {/* Hero Section: iPhone 17 Pro */}
      <section className={styles.heroSection}>
        <div className={styles.heroImage}>
          <Image
            src="/Apple Home page/hero_iphone_17_pro__bknyzxfk2agi_largetall.jpg.jpeg"
            alt="iPhone 17 Pro"
            fill
            className={styles.heroImageElement}
            priority
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>iPhone 17 Pro</h1>
          <p className={styles.heroSubtitle}>Titanium. So strong. So light. So Pro.</p>
          <div className={styles.heroLinks}>
            <a href="#" className={styles.heroLink}>Learn more &gt;</a>
            <a href="#" className={styles.heroLink}>Buy &gt;</a>
          </div>
        </div>
      </section>

      {/* Hero Section: iPhone 17 */}
      <section className={`${styles.heroSection} ${styles.whiteHero}`}>
        <div className={styles.heroImage}>
          <Image
            src="/Apple Home page/hero_iphone_17__c5vvimu9a20y_largetall.jpg.jpeg"
            alt="iPhone 17"
            fill
            className={styles.heroImageElement}
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className={`${styles.heroTitle} ${styles.darkText}`}>iPhone 17</h1>
          <p className={`${styles.heroSubtitle} ${styles.darkText}`}>Newphoria.</p>
          <div className={styles.heroLinks}>
            <a href="#" className={`${styles.heroLink} ${styles.darkLink}`}>Learn more &gt;</a>
            <a href="#" className={`${styles.heroLink} ${styles.darkLink}`}>Buy &gt;</a>
          </div>
        </div>
      </section>

      {/* Hero Section: Apple Watch */}
      <section className={styles.heroSection}>
        <div className={styles.heroImage}>
          <Image
            src="/Apple Home page/promo_apple_watch_series_11__b63hxviqvonm_large.jpg.jpeg"
            alt="Apple Watch Series 11"
            fill
            className={styles.heroImageElement}
          />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.watchLogo}>
            <span className={styles.appleSymbol}>🍎</span>
            <span className={styles.watchText}>WATCH</span>
          </div>
          <p className={styles.watchSeries}>SERIES 11</p>
          <p className={styles.heroSubtitle}>Smarter. Brighter. Mightier.</p>
          <div className={styles.heroLinks}>
            <a href="#" className={styles.heroLink}>Learn more &gt;</a>
            <a href="#" className={styles.heroLink}>Buy &gt;</a>
          </div>
        </div>
      </section>

      {/* Promotional Grid */}
      <section className={styles.promoGrid}>
        {/* MacBook Pro */}
        <div className={styles.promoCard}>
          <Image
            src="/Apple Home page/promo_macbook_air__fqowrtnxewqe_large.jpg.jpeg"
            alt="MacBook Pro"
            fill
            className={styles.promoImage}
          />
          <div className={styles.promoContent}>
            <h2 className={styles.promoTitle}>MacBook Pro</h2>
            <p className={styles.promoSubtitle}>Mind-blowing. Head-turning.</p>
          </div>
        </div>

        {/* iPad */}
        <div className={styles.promoCard}>
          <Image
            src="/Apple Home page/promo_ipad_air_avail__6i02t7nujr62_large.jpg.jpeg"
            alt="iPad"
            fill
            className={styles.promoImage}
          />
          <div className={`${styles.promoContent} ${styles.darkContent}`}>
            <h2 className={`${styles.promoTitle} ${styles.darkText}`}>iPad</h2>
            <p className={`${styles.promoSubtitle} ${styles.darkText}`}>Lovable. Drawable. Magical.</p>
          </div>
        </div>

        {/* AirPods Pro */}
        <div className={styles.promoCard}>
          <Image
            src="/Apple Home page/promo_airpodspro_3__f6xmza7bglei_large.jpg.jpeg"
            alt="AirPods Pro"
            fill
            className={styles.promoImage}
          />
          <div className={styles.promoContent}>
            <h2 className={styles.promoTitle}>AirPods Pro</h2>
            <p className={styles.promoSubtitle}>Adaptive Audio. Now playing.</p>
          </div>
        </div>

        {/* Apple Card */}
        <div className={styles.promoCard}>
          <Image
            src="/Apple Home page/promo_apple_card__5cm7draujpey_large.jpg.jpeg"
            alt="Apple Card"
            fill
            className={styles.promoImage}
          />
          <div className={`${styles.promoContent} ${styles.darkContent}`}>
            <h2 className={`${styles.promoTitle} ${styles.darkText}`}>🍎Card</h2>
            <p className={`${styles.promoSubtitle} ${styles.darkText}`}>Get up to 3% Daily Cash back with every purchase.</p>
          </div>
        </div>

        {/* Trade In */}
        <div className={styles.promoCard}>
          <Image
            src="/Apple Home page/promo_iphone_tradein__bugw15ka691e_large.jpg.jpeg"
            alt="Apple Trade In"
            fill
            className={styles.promoImage}
          />
          <div className={`${styles.promoContent} ${styles.darkContent}`}>
            <h2 className={`${styles.promoTitle} ${styles.darkText}`}>🍎Trade In</h2>
            <p className={`${styles.promoSubtitle} ${styles.darkText}`}>Get $200-$650 in credit when you trade in iPhone 11 or higher.</p>
          </div>
        </div>

        {/* M3 Chip - Using MacBook Air image as placeholder */}
        <div className={styles.promoCard}>
          <Image
            src="/Apple Home page/promo_macbook_air__fqowrtnxewqe_large.jpg.jpeg"
            alt="M3 Chip"
            fill
            className={styles.promoImage}
          />
          <div className={styles.promoContent}>
            <h2 className={styles.promoTitle}>The new M3 chip</h2>
            <p className={styles.promoSubtitle}>Scary fast.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}


