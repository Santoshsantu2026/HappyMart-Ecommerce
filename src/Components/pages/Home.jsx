import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <main className="shop-home" id="welcome">
      <div className="shop-announcement">
        <span>Good finds, good vibes.</span>
        <span>Welcome to HappyMart</span>
      </div>

      <section className="shop-hero">
        <div className="shop-hero-copy">
          <p className="shop-eyebrow"><span /> YOUR HAPPY PLACE TO SHOP</p>
          <h1>Everyday shopping,<br /><em>made happy.</em></h1>
          <p className="shop-hero-description">
            Welcome to HappyMart—a cheerful place to discover the things you need
            and the little things you love. We make finding your next favorite simple.
          </p>
          <Link className="shop-primary-button" to="/adminportal/products">
            Explore HappyMart <span aria-hidden="true">→</span>
          </Link>
          <a className="shop-text-link" href="#our-story">Get to know us <span aria-hidden="true">↓</span></a>
        </div>

        <div className="shop-hero-art" aria-label="HappyMart welcome illustration">
          <div className="shop-art-orbit shop-art-orbit-one" />
          <div className="shop-art-orbit shop-art-orbit-two" />
          <div className="shop-brand-badge">
            <span className="shop-brand-sun" aria-hidden="true">✳</span>
            <span className="shop-brand-name">Happy<br /><em>Mart</em></span>
            <span className="shop-brand-tagline">find your happy</span>
          </div>
          <div className="shop-note shop-note-top">
            <span className="shop-note-sparkle">✦</span>
            <span>A happy place<br /><strong>to find your favorites</strong></span>
          </div>
          <div className="shop-note shop-note-bottom">
            <span className="shop-note-star">✳</span>
            <span>Everyday finds<br /><strong>made a little brighter</strong></span>
          </div>
          <span className="shop-art-sparkle shop-art-sparkle-one" aria-hidden="true">✦</span>
          <span className="shop-art-sparkle shop-art-sparkle-two" aria-hidden="true">✧</span>
        </div>
      </section>

      <section className="shop-benefits" id="our-story" aria-label="About HappyMart">
        <div>
          <span aria-hidden="true">♡</span>
          <p><strong>A little something for everyone</strong><small>Explore a variety of everyday favorites in one place.</small></p>
        </div>
        <div>
          <span aria-hidden="true">✦</span>
          <p><strong>Easy, enjoyable browsing</strong><small>Find what you're looking for without the fuss.</small></p>
        </div>
        <div>
          <span aria-hidden="true">☻</span>
          <p><strong>Shopping should feel happy</strong><small>That's the simple idea behind HappyMart.</small></p>
        </div>
      </section>

      <footer className="shop-footer">
        <span className="shop-footer-mark" aria-hidden="true">h.</span>
        <p>HappyMart — everyday shopping, made happy.</p>
        <a href="#welcome">Back to top ↑</a>
      </footer>
    </main>
  )
}

export default Home
