'use client';
import Image from 'next/image';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import styles from './StorePage.module.css';

export default function StorePage() {
  const categories = [
    { name: 'MAC', code: 'MAC', href: '#', description: 'MacBook Pro • MacBook Air • iMac • Mac Pro' },
    { name: 'IPAD', code: 'IPD', href: '#', description: 'iPad Pro • iPad Air • iPad • iPad mini' },
    { name: 'IPHONE', code: 'IPH', href: '#', description: 'iPhone 17 Pro • iPhone 17 • iPhone 16' },
    { name: 'WATCH', code: 'WTC', href: '#', description: 'Apple Watch Series 11 • Apple Watch SE' },
    { name: 'AIRPODS', code: 'APD', href: '#', description: 'AirPods Pro • AirPods • AirPods Max' },
    { name: 'TV & HOME', code: 'TVH', href: '#', description: 'Apple TV • HomePod • HomePod mini' },
    { name: 'ACCESSORIES', code: 'ACC', href: '#', description: 'Cases • Cables • Chargers • Stands' },
    { name: 'VISION PRO', code: 'VSP', href: '#', description: 'Apple Vision Pro • Accessories' },
  ];

  const featuredProducts = [
    {
      id: '001',
      category: 'IPHONE',
      title: 'iPhone 17 Pro',
      description: 'Titanium. So strong. So light. So Pro.',
      price: 'From $999',
      image: '/Apple store/store-card-40-iphone-17-pro-202509.jpeg',
      href: '#',
      featured: true
    },
    {
      id: '002',
      category: 'IPHONE',
      title: 'iPhone 17',
      description: 'Newphoria.',
      price: 'From $799',
      image: '/Apple store/store-card-40-iphone-17-202509.jpeg',
      href: '#',
      featured: false
    },
    {
      id: '003',
      category: 'WATCH',
      title: 'Apple Watch Series 11',
      description: 'Smarter. Brighter. Mightier.',
      price: 'From $399',
      image: '/Apple store/store-card-40-watch-s11-202509.jpeg',
      href: '#',
      featured: true
    },
    {
      id: '004',
      category: 'MAC',
      title: 'MacBook Air',
      description: 'Lean. Mean. M3 machine.',
      price: 'From $999',
      image: '/Apple store/store-card-40-bts-edu-macbook-air-ipad-air-202503.jpeg',
      href: '#',
      featured: false
    },
    {
      id: '005',
      category: 'AIRPODS',
      title: 'AirPods Pro',
      description: 'Adaptive Audio. Now playing.',
      price: 'From $249',
      image: '/Apple store/store-card-40-accessories-story-202509.jpeg',
      href: '#',
      featured: false
    },
    {
      id: '006',
      category: 'AI',
      title: 'Apple Intelligence',
      description: 'The future of AI is here.',
      price: 'Free',
      image: '/Apple store/store-card-50-apple-intelligence-202509.jpeg',
      href: '#',
      featured: true
    }
  ];

  const premiumServices = [
    {
      code: 'SWS',
      title: 'SHOP WITH SPECIALIST',
      description: 'Expert guidance and personalized recommendations for your needs.',
      href: '#',
      icon: '👨‍💼'
    },
    {
      code: 'ACP',
      title: 'APPLECARE+',
      description: 'Comprehensive protection and support for your Apple devices.',
      href: '#',
      icon: '🛡️'
    },
    {
      code: 'TAA',
      title: 'TODAY AT APPLE',
      description: 'Free creative sessions and workshops at Apple Store locations.',
      href: '#',
      icon: '🎨'
    },
    {
      code: 'REF',
      title: 'REFURBISHED',
      description: 'Certified pre-owned devices with full warranty and support.',
      href: '#',
      icon: '♻️'
    }
  ];

  const experiences = [
    {
      code: 'GFT',
      title: 'GIFTING',
      description: 'Personalize with free engraving and gift wrapping options.',
      href: '#',
      highlight: true
    },
    {
      code: 'MUS',
      title: 'APPLE MUSIC',
      description: 'Unlimited access to millions of songs and exclusive content.',
      href: '#',
      highlight: false
    },
    {
      code: 'BUS',
      title: 'BUSINESS',
      description: 'Enterprise solutions and volume pricing for organizations.',
      href: '#',
      highlight: false
    },
    {
      code: 'GOV',
      title: 'GOVERNMENT',
      description: 'Special pricing and financing options for government employees.',
      href: '#',
      highlight: false
    }
  ];

  return (
    <div className={styles.container}>
      <Header />
      
      {/* Enhanced Swiss Design Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <div className={styles.titleContainer}>
              <h1 className={styles.title}>STORE</h1>
              <div className={styles.titleAccent}></div>
            </div>
            <p className={styles.subtitle}>The best way to buy the products you love.</p>
            <div className={styles.headerStats}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>8</span>
                <span className={styles.statLabel}>Categories</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>24/7</span>
                <span className={styles.statLabel}>Support</span>
              </div>
            </div>
          </div>
          <div className={styles.headerRight}>
            <Link href="#" className={styles.helpLink}>
              <div className={styles.helpIcon}>
                <span>?</span>
              </div>
              <div className={styles.helpContent}>
                <span className={styles.helpTitle}>Need shopping help?</span>
                <span className={styles.helpSubtitle}>Chat with our specialists</span>
              </div>
            </Link>
            <Link href="#" className={styles.profileLink}>
              <div className={styles.profileIcon}>
                <div className={styles.profileDot}></div>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Enhanced Category Navigation */}
      <nav className={styles.categoryNav}>
        <div className={styles.categoryContainer}>
          <div className={styles.categoryHeader}>
            <h2 className={styles.categoryTitle}>CATEGORIES</h2>
            <div className={styles.categoryCount}>8</div>
          </div>
          <div className={styles.categoryGrid}>
            {categories.map((category, index) => (
              <Link key={index} href={category.href} className={styles.categoryItem}>
                <div className={styles.categoryCode}>{category.code}</div>
                <div className={styles.categoryContent}>
                  <h3 className={styles.categoryName}>{category.name}</h3>
                  <p className={styles.categoryDescription}>{category.description}</p>
                </div>
                <div className={styles.categoryArrow}>→</div>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Enhanced Products Section */}
      <section className={styles.productsSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitleContainer}>
            <h2 className={styles.sectionTitle}>FEATURED PRODUCTS</h2>
            <div className={styles.sectionAccent}></div>
          </div>
          <div className={styles.sectionMeta}>
            <div className={styles.sectionNumber}>01</div>
            <div className={styles.sectionDescription}>Latest innovations</div>
          </div>
        </div>
        
        <div className={styles.productsGrid}>
          {featuredProducts.map((product, index) => (
            <Link key={index} href={product.href} className={`${styles.productCard} ${product.featured ? styles.featured : ''}`}>
              <div className={styles.productImage}>
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className={styles.productImageElement}
                />
                {product.featured && <div className={styles.featuredBadge}>FEATURED</div>}
              </div>
              <div className={styles.productInfo}>
                <div className={styles.productHeader}>
                  <div className={styles.productCode}>{product.id}</div>
                  <div className={styles.productCategory}>{product.category}</div>
                </div>
                <h3 className={styles.productTitle}>{product.title}</h3>
                <p className={styles.productDescription}>{product.description}</p>
                <div className={styles.productFooter}>
                  <div className={styles.productPrice}>{product.price}</div>
                  <div className={styles.productArrow}>→</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Enhanced Services Section */}
      <section className={styles.servicesSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitleContainer}>
            <h2 className={styles.sectionTitle}>PREMIUM SERVICES</h2>
            <div className={styles.sectionAccent}></div>
          </div>
          <div className={styles.sectionMeta}>
            <div className={styles.sectionNumber}>02</div>
            <div className={styles.sectionDescription}>Expert support</div>
          </div>
        </div>
        
        <div className={styles.servicesGrid}>
          {premiumServices.map((service, index) => (
            <Link key={index} href={service.href} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>{service.icon}</div>
              <div className={styles.serviceCode}>{service.code}</div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>
              <div className={styles.serviceArrow}>→</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Enhanced Experiences Section */}
      <section className={styles.experiencesSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitleContainer}>
            <h2 className={styles.sectionTitle}>EXCLUSIVE EXPERIENCES</h2>
            <div className={styles.sectionAccent}></div>
          </div>
          <div className={styles.sectionMeta}>
            <div className={styles.sectionNumber}>03</div>
            <div className={styles.sectionDescription}>Special offers</div>
          </div>
        </div>
        
        <div className={styles.experiencesGrid}>
          {experiences.map((experience, index) => (
            <Link key={index} href={experience.href} className={`${styles.experienceCard} ${experience.highlight ? styles.highlighted : ''}`}>
              <div className={styles.experienceCode}>{experience.code}</div>
              <h3 className={styles.experienceTitle}>{experience.title}</h3>
              <p className={styles.experienceDescription}>{experience.description}</p>
              <div className={styles.experienceArrow}>→</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Enhanced Info Section */}
      <section className={styles.infoSection}>
        <div className={styles.infoContainer}>
          <div className={styles.infoHeader}>
            <h2 className={styles.infoTitle}>STORE INFORMATION</h2>
            <div className={styles.infoAccent}></div>
          </div>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>📍</div>
              <div className={styles.infoCode}>LOC</div>
              <div className={styles.infoContent}>
                <h4>FIND STORE</h4>
                <p>Locate your nearest Apple Store with real-time availability</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>🚚</div>
              <div className={styles.infoCode}>DEL</div>
              <div className={styles.infoContent}>
                <h4>FAST DELIVERY</h4>
                <p>Same-day delivery available in select areas</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>🛠️</div>
              <div className={styles.infoCode}>SUP</div>
              <div className={styles.infoContent}>
                <h4>24/7 SUPPORT</h4>
                <p>Round-the-clock customer assistance and technical support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}