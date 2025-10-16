'use client';
import Image from 'next/image';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import styles from './iPadPage.module.css';

export default function iPadPage() {
  const scrambledCards = [
    { 
      title: 'Apple Intelligence', 
      code: 'AI',
      description: 'Personal, private, powerful.',
      image: '/apple-ipad/5.jpg'
    },
    { 
      title: 'Productivity', 
      code: 'PRO',
      description: 'Your workplace can be any place.',
      image: '/apple-ipad/6.jpg'
    },
    { 
      title: 'Creativity', 
      code: 'CRE',
      description: 'Take your inner artist out and about.',
      image: '/apple-ipad/7.jpg'
    },
    { 
      title: 'Learning', 
      code: 'EDU',
      description: 'Your classroom can be anywhere.',
      image: '/apple-ipad/8.jpg'
    },
    { 
      title: 'Entertainment', 
      code: 'ENT',
      description: 'Kick back. Tune in. Game on.',
      image: '/apple-ipad/9.jpg'
    },
    { 
      title: 'Apple Pencil', 
      code: 'APN',
      description: 'Dream it up. Jot it down.',
      image: '/apple-ipad/10.jpg'
    },
    { 
      title: 'iPadOS + Apps', 
      code: 'IOS',
      description: 'Everyday superpowers. Built right in.',
      image: '/apple-ipad/11.jpg'
    }
  ];

  const pricingCards = [
    { 
      name: 'iPad Pro', 
      code: 'IPP',
      description: 'The ultimate iPad experience with the most advanced technology.',
      price: 'From $799',
      image: '/apple-ipad/1.png',
      href: '#',
      featured: true,
      specs: ['13" or 11"', 'M4 chip', 'Ultra Retina XDR', 'Apple Pencil Pro']
    },
    { 
      name: 'iPad Air', 
      code: 'IPA',
      description: 'Serious performance in a thin and light design.',
      price: 'From $599',
      image: '/apple-ipad/2.png',
      href: '#',
      featured: false,
      specs: ['13" or 11"', 'M3 chip', 'Liquid Retina', 'Apple Pencil Pro']
    },
    { 
      name: 'iPad', 
      code: 'IPD',
      description: 'The colorful, all‑screen iPad for the things you do every day.',
      price: 'From $449',
      image: '/apple-ipad/3.png',
      href: '#',
      featured: false,
      specs: ['11"', 'A16 chip', 'Liquid Retina', 'Apple Pencil (USB-C)']
    },
    { 
      name: 'iPad mini', 
      code: 'IPM',
      description: 'The full iPad experience in an ultraportable design.',
      price: 'From $499',
      image: '/apple-ipad/4.png',
      href: '#',
      featured: false,
      specs: ['8.3"', 'A17 Pro chip', 'Liquid Retina', 'Apple Pencil Pro']
    }
  ];

  const accessories = [
    {
      name: 'Apple Pencil Pro',
      code: 'APP',
      description: 'Dream it up. Jot it down.',
      price: 'From $129',
      image: '/apple-ipad/10.jpg',
      href: '#'
    },
    {
      name: 'Magic Keyboard',
      code: 'MKB',
      description: 'Type it out. Take it with you.',
      price: 'From $299',
      image: '/apple-ipad/11.jpg',
      href: '#'
    }
  ];

  const whyApple = [
    {
      title: 'Save with Apple Trade In',
      code: 'TRI',
      description: 'Get credit towards your next iPad when you trade in an eligible device.',
      image: '/Apple store/store-card-40-refurb-202408.jpeg',
      href: '#'
    },
    {
      title: 'Get flexible delivery and easy pickup',
      code: 'DEL',
      description: 'Choose two‑hour delivery from an Apple Store, free delivery or easy pickup options.',
      image: '/Apple store/store-card-40-apple-music-202509.jpeg',
      href: '#'
    },
    {
      title: 'Personalize your iPad for free',
      code: 'ENG',
      description: 'Engrave your new iPad with a mix of emoji, names, initials and numbers.',
      image: '/Apple store/store-card-50-gifting-202509.jpeg',
      href: '#'
    },
    {
      title: 'Shop live with a Specialist',
      code: 'SPE',
      description: 'Let us guide you live over video and answer all of your questions.',
      image: '/Apple store/store-card-50-specialist-help-202506.jpeg',
      href: '#'
    }
  ];

  return (
    <div className={styles.container}>
      <Header />
      {/* Label above hero */}
      <h2 className={styles.heroLabel}>ipad</h2>
      
      {/* Hero Section with MP4 Video */}
      <section className={styles.heroSection}>
        <div className={styles.heroVideoContainer}>
          <video 
            className={styles.heroVideo}
            autoPlay 
            muted 
            loop 
            playsInline
          >
            <source src="/apple-ipad/x1fba949bf_large.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Overlay removed per request */}
        </div>
      </section>

      {/* Get to know iPad - Scrambled Cards */}
      <section className={styles.scrambledSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitleContainer}>
            <h2 className={styles.sectionTitle}>Get to know ipad</h2>
          </div>
        </div>
        
        <div className={styles.scrambledGrid}>
          {scrambledCards.map((card, index) => (
            <div key={index} className={styles.scrambledCard}>
              <div className={styles.scrambledImage}>
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className={styles.scrambledImageElement}
                />
              </div>
              <div className={styles.scrambledContent}>
                <div className={styles.scrambledCode}>{card.code}</div>
                <h3 className={styles.scrambledTitle}>{card.title}</h3>
                <p className={styles.scrambledDescription}>{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Explore the lineup - Pricing Cards */}
      <section className={styles.lineupSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitleContainer}>
            <h2 className={styles.sectionTitle}>Explore the lineup</h2>
          </div>
        </div>
        
        <div className={styles.pricingGrid}>
          {pricingCards.map((model, index) => (
            <Link key={index} href={model.href} className={`${styles.pricingCard} ${model.featured ? styles.featured : ''}`}>
              <div className={styles.pricingImage}>
                <Image
                  src={model.image}
                  alt={model.name}
                  fill
                  className={styles.pricingImageElement}
                />
                {model.featured && <div className={styles.featuredBadge}>FEATURED</div>}
              </div>
              <div className={styles.pricingInfo}>
                <div className={styles.pricingHeader}>
                  <div className={styles.pricingCode}>{model.code}</div>
                  <div className={styles.pricingPrice}>{model.price}</div>
                </div>
                <h3 className={styles.pricingName}>{model.name}</h3>
                <p className={styles.pricingDescription}>{model.description}</p>
                <div className={styles.pricingSpecs}>
                  {model.specs.map((spec, specIndex) => (
                    <span key={specIndex} className={styles.specItem}>{spec}</span>
                  ))}
                </div>
                <div className={styles.pricingActions}>
                  <span className={styles.learnLink}>Learn more</span>
                  <span className={styles.buyLink}>Buy</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* iPad essentials - Swiss Design */}
      <section className={styles.essentialsSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitleContainer}>
            <h2 className={styles.sectionTitle}>ipad essentials</h2>
          </div>
        </div>
        
        <div className={styles.essentialsGrid}>
          {accessories.map((accessory, index) => (
            <Link key={index} href={accessory.href} className={styles.essentialCard}>
              <div className={styles.essentialImage}>
                <Image
                  src={accessory.image}
                  alt={accessory.name}
                  fill
                  className={styles.essentialImageElement}
                />
              </div>
              <div className={styles.essentialInfo}>
                <div className={styles.essentialCode}>{accessory.code}</div>
                <h3 className={styles.essentialTitle}>{accessory.name}</h3>
                <p className={styles.essentialDescription}>{accessory.description}</p>
                <div className={styles.essentialPrice}>{accessory.price}</div>
                <div className={styles.essentialArrow}>→</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Apple is the best place to buy iPad */}
      <section className={styles.whyAppleSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitleContainer}>
            <h2 className={styles.sectionTitle}>Why Apple is the best place to buy ipad</h2>
          </div>
        </div>
        
        <div className={styles.whyAppleGrid}>
          {whyApple.map((item, index) => (
            <Link key={index} href={item.href} className={styles.whyAppleCard}>
              <div className={styles.whyAppleImage}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={styles.whyAppleImageElement}
                />
              </div>
              <div className={styles.whyAppleInfo}>
                <div className={styles.whyAppleCode}>{item.code}</div>
                <h3 className={styles.whyAppleTitle}>{item.title}</h3>
                <p className={styles.whyAppleDescription}>{item.description}</p>
                <div className={styles.whyAppleArrow}>→</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}