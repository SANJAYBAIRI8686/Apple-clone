import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Disclaimer Text */}
      <div className={styles.disclaimer}>
        <p className={styles.disclaimerText}>
          * Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. Not all devices are eligible for credit. You must be at least 18 years old to be eligible to trade in for credit or for an Apple Gift Card. Trade-in value may be applied toward qualifying new device purchase, or added to an Apple Gift Card. Actual value awarded is based on receipt of a qualifying device matching the description provided when estimate was made. Sales tax may be assessed on full value of a new device purchase. In-store trade-in requires presentation of a valid photo ID. Offer may not be available in all stores, and may vary between in-store and online trade-in. Some stores may have additional requirements. Apple or its trade-in partners reserve the right to refuse or limit quantity of any trade-in transaction for any reason. More details are available from Apple&apos;s trade-in partner for trade-in and recycling of eligible devices. Restrictions and limitations may apply.
        </p>
        <p className={styles.disclaimerText}>
          To access and use all Apple Card features and products available only to Apple Card users, you must add Apple Card to Wallet on an iPhone or iPad with iOS 12.4 or later or iPadOS. To manage Apple Card Monthly Installments, you need an iPhone with iOS 13.2 or later or an iPad with iPadOS 13.2 or later. Update to the latest version of iOS or iPadOS by going to Settings &gt; General &gt; Software Update. Tap Download and Install.
        </p>
        <p className={styles.disclaimerText}>
          Available for qualifying applicants in the United States. Apple Card is issued by Goldman Sachs Bank USA, Salt Lake City Branch. Learn more about how Apple Card applications are evaluated at support.apple.com/kb/HT209218.
        </p>
      </div>

      {/* Link Columns */}
      <div className={styles.linkColumns}>
        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Shop and Learn</h3>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.footerLink}>Store</a></li>
            <li><a href="#" className={styles.footerLink}>Mac</a></li>
            <li><a href="#" className={styles.footerLink}>iPad</a></li>
            <li><a href="#" className={styles.footerLink}>iPhone</a></li>
            <li><a href="#" className={styles.footerLink}>Watch</a></li>
            <li><a href="#" className={styles.footerLink}>AirPods</a></li>
            <li><a href="#" className={styles.footerLink}>TV & Home</a></li>
            <li><a href="#" className={styles.footerLink}>AirTag</a></li>
            <li><a href="#" className={styles.footerLink}>Accessories</a></li>
            <li><a href="#" className={styles.footerLink}>Gift Cards</a></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Apple Wallet</h3>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.footerLink}>Wallet</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Card</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Pay</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Cash</a></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Account</h3>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.footerLink}>Manage Your Apple ID</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Store Account</a></li>
            <li><a href="#" className={styles.footerLink}>iCloud.com</a></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Entertainment</h3>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.footerLink}>Apple One</a></li>
            <li><a href="#" className={styles.footerLink}>Apple TV+</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Music</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Arcade</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Fitness+</a></li>
            <li><a href="#" className={styles.footerLink}>Apple News+</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Podcasts</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Books</a></li>
            <li><a href="#" className={styles.footerLink}>App Store</a></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Apple Store</h3>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.footerLink}>Find a Store</a></li>
            <li><a href="#" className={styles.footerLink}>Genius Bar</a></li>
            <li><a href="#" className={styles.footerLink}>Today at Apple</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Camp</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Store App</a></li>
            <li><a href="#" className={styles.footerLink}>Certified Refurbished</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Trade In</a></li>
            <li><a href="#" className={styles.footerLink}>Financing</a></li>
            <li><a href="#" className={styles.footerLink}>Carrier Deals at Apple</a></li>
            <li><a href="#" className={styles.footerLink}>Order Status</a></li>
            <li><a href="#" className={styles.footerLink}>Shopping Help</a></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3 className={styles.columnTitle}>For Business</h3>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.footerLink}>Apple and Business</a></li>
            <li><a href="#" className={styles.footerLink}>Shop for Business</a></li>
          </ul>

          <h3 className={styles.columnTitle}>For Education</h3>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.footerLink}>Apple and Education</a></li>
            <li><a href="#" className={styles.footerLink}>Shop for K-12</a></li>
            <li><a href="#" className={styles.footerLink}>Shop for College</a></li>
          </ul>

          <h3 className={styles.columnTitle}>For Healthcare</h3>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.footerLink}>Apple in Healthcare</a></li>
            <li><a href="#" className={styles.footerLink}>Health on Apple Watch</a></li>
            <li><a href="#" className={styles.footerLink}>Health Records on iPhone</a></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Apple Values</h3>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.footerLink}>Accessibility</a></li>
            <li><a href="#" className={styles.footerLink}>Education</a></li>
            <li><a href="#" className={styles.footerLink}>Environment</a></li>
            <li><a href="#" className={styles.footerLink}>Inclusion and Diversity</a></li>
            <li><a href="#" className={styles.footerLink}>Privacy</a></li>
            <li><a href="#" className={styles.footerLink}>Racial Equity and Justice</a></li>
            <li><a href="#" className={styles.footerLink}>Supplier Responsibility</a></li>
          </ul>

          <h3 className={styles.columnTitle}>About Apple</h3>
          <ul className={styles.linkList}>
            <li><a href="#" className={styles.footerLink}>Newsroom</a></li>
            <li><a href="#" className={styles.footerLink}>Apple Leadership</a></li>
            <li><a href="#" className={styles.footerLink}>Career Opportunities</a></li>
            <li><a href="#" className={styles.footerLink}>Investors</a></li>
            <li><a href="#" className={styles.footerLink}>Ethics & Compliance</a></li>
            <li><a href="#" className={styles.footerLink}>Events</a></li>
            <li><a href="#" className={styles.footerLink}>Contact Apple</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomContent}>
          <div className={styles.copyright}>
            <p className={styles.copyrightText}>
              Copyright © 2024 Apple Inc. All rights reserved.
            </p>
          </div>
          <div className={styles.legalLinks}>
            <a href="#" className={styles.legalLink}>Privacy Policy</a>
            <a href="#" className={styles.legalLink}>Terms of Use</a>
            <a href="#" className={styles.legalLink}>Sales and Refunds</a>
            <a href="#" className={styles.legalLink}>Legal</a>
            <a href="#" className={styles.legalLink}>Site Map</a>
          </div>
          <div className={styles.country}>
            <a href="#" className={styles.countryLink}>United States</a>
          </div>
        </div>
      </div>
    </footer>
  )
}


