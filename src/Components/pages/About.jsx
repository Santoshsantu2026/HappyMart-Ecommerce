import { Link } from 'react-router-dom'

const About = () => {
  return (
    <main className="about-page">
      <section className="about-cover">
        <span className="about-cover-spark about-cover-spark-one" aria-hidden="true">✳</span>
        <span className="about-cover-spark about-cover-spark-two" aria-hidden="true">✦</span>
        <div className="about-cover-content">
          <p className="about-eyebrow"><span /> THE HAPPY MART STORY</p>
          <h1>Little things.<br /><em>Brighter days.</em></h1>
          <p className="about-cover-intro">
            We bring everyday essentials and delightful discoveries together,
            so finding something good feels good too.
          </p>
          <Link className="about-cta" to="/userportal/products">
            Get to know our finds <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="about-cover-caption">A happier kind of everyday shopping</p>
      </section>

      <div className="about-marquee" aria-label="Thoughtful finds, simple shopping, brighter days">
        <div className="about-marquee-track" aria-hidden="true">
          <span>THOUGHTFUL FINDS</span><i>✳</i><span>SIMPLE SHOPPING</span><i>✳</i>
          <span>BRIGHTER DAYS</span><i>✳</i><span>THOUGHTFUL FINDS</span><i>✳</i>
          <span>SIMPLE SHOPPING</span><i>✳</i><span>BRIGHTER DAYS</span><i>✳</i>
        </div>
      </div>

      <section className="about-story-panel">
        <div className="about-story-heading">
          <p className="about-eyebrow"><span /> WHY WE'RE HERE</p>
          <h2>Shopping can be useful <em>and joyful.</em></h2>
        </div>
        <div className="about-story-copy">
          <p>
            Some days call for the things you rely on. Others call for a small
            surprise. HappyMart brings both into one welcoming place, with
            browsing that feels clear, easy, and enjoyable.
          </p>
          <p>
            We believe the best everyday shop is the one that helps you find
            what you need—and leaves you smiling about what you found.
          </p>
          <Link className="about-text-link" to="/userportal/products">
            Take a look around <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="about-principles-section" aria-label="What guides HappyMart">
        <div className="about-principles-heading">
          <p className="about-eyebrow"><span /> OUR POINT OF VIEW</p>
          <h2>The good stuff is in the <em>details.</em></h2>
        </div>
        <div className="about-principles">
          <article className="about-principle">
            <span className="about-principle-number">01</span>
            <div>
              <p>WHAT WE BRING TOGETHER</p>
              <h3>Everyday favorites</h3>
              <p className="about-principle-description">
                Useful essentials and little discoveries for all kinds of days.
              </p>
            </div>
            <span className="about-principle-mark" aria-hidden="true">↗</span>
          </article>
          <article className="about-principle">
            <span className="about-principle-number">02</span>
            <div>
              <p>HOW WE WANT IT TO FEEL</p>
              <h3>Simple and welcoming</h3>
              <p className="about-principle-description">
                A relaxed place to browse, find what you need, and enjoy the moment.
              </p>
            </div>
            <span className="about-principle-mark" aria-hidden="true">↗</span>
          </article>
          <article className="about-principle">
            <span className="about-principle-number">03</span>
            <div>
              <p>WHY IT MATTERS</p>
              <h3>More joy in the everyday</h3>
              <p className="about-principle-description">
                Because a good find can turn an ordinary moment into a bright one.
              </p>
            </div>
            <span className="about-principle-mark" aria-hidden="true">↗</span>
          </article>
        </div>
      </section>

      <section className="about-closing">
        <span className="about-closing-star" aria-hidden="true">✳</span>
        <div>
          <p className="about-eyebrow"><span /> YOUR NEXT GOOD FIND</p>
          <h2>Make room for a little <em>happy.</em></h2>
        </div>
        <Link className="about-cta" to="/userportal/products">
          Explore HappyMart <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  )
}

export default About
