import React, { useEffect } from 'react'
import './HomePage.css'

const designImage =
  'https://www.lectra.com/sites/default/files/styles/image_16_9_1920x1080/public/2021-11/AccuMark3D-645-365.jpg?itok=TN1q-Zlw'

const designImage1 =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCr6s2T91HKkn3BHWoaEAJ-xMjOrtH7gRyNhTG17lbEg&s=10'

const designImage2 =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCr6s2T91HKkn3BHWoaEAJ-xMjOrtH7gRyNhTG17lbEg&s=10'

const designImage3 =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAqXqt5nvQAVBO7F_ERN_xx1Wo_jE86rd31wAbfBqRWg&s=10'

const designImages = [
  {
    title: '3D Jacket Pattern Visualization',
    description:
      'A digital jacket preview alongside its corresponding pattern pieces.',
    number: '01',
    type: '3D CAD DESIGN',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt0-T7ghBJOSHLpdyRLoP1hxuh4eoFkvZPBai6pHvIzA&s=10',
  },
  {
    title: 'Digital Jacket Pattern Making',
    description:
      'Computerized jacket panels and detailed pattern outlines.',
    number: '02',
    type: '2D PATTERN',
    image:
      'https://www.toray-acs.co.jp/en/products/creacompo2_patternmagic2_09_2.jpg',
  },
  {
    title: 'Technical Pattern Editing',
    description:
      'Editing jacket shapes, seam lines and construction details.',
    number: '03',
    type: 'PATTERN EDITING',
    image:
      'https://www.toray-acs.co.jp/products/creacompo2_patternmagic2_10_2.jpg',
  },
  {
    title: 'Computerized Pattern Grading',
    description:
      'Digital size grading with multiple pattern outlines.',
    number: '04',
    type: 'PATTERN GRADING',
    image:
      'https://www.creasolution.it/wp-content/uploads/2017/04/3-1.jpg',
  },
  {
    title: 'Jacket Pattern Layout',
    description:
      'Jacket panels, sleeves, collars and other garment pieces arranged digitally.',
    number: '05',
    type: 'PATTERN LAYOUT',
    image:
      'https://www.xue5156.com/Uploads/Picture/2019-06-04/5cf60aa5e1282.png',
  },
  {
    title: 'Digital Garment Pattern Workspace',
    description:
      'A computerized workspace for garment pattern development.',
    number: '06',
    type: 'CAD WORKSPACE',
    image:
      'https://noyabilgisayar.net/sayfa_resimleri/modelistlik/1.png',
  },
]

function HomePage() {

  // SEO META TAGS
  useEffect(() => {
    const pageTitle =
      'Computerized Jacket Pattern Designing | Danish'

    const pageDescription =
      'Pattern Master offers computerized jacket pattern designing for men and women, including digital jacket patterns, 2D technical drawings, 3D jacket visualization, pattern grading and CAD pattern development.'

    document.title = pageTitle

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      )

      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }

      element.setAttribute('content', content)
    }

    // Basic SEO
    setMeta('name', 'description', pageDescription)

    setMeta(
      'name',
      'keywords',
      'computerized jacket pattern designing, jacket pattern making, digital jacket patterns, 2D garment patterns, 3D jacket design, CAD pattern designing, mens jacket patterns, womens jacket patterns, pattern grading'
    )

    setMeta(
      'name',
      'robots',
      'index, follow, max-image-preview:large'
    )

    setMeta('name', 'author', 'Pattern Master')

    // Open Graph SEO
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:title', pageTitle)
    setMeta('property', 'og:description', pageDescription)
    setMeta('property', 'og:site_name', 'Pattern Master')

    // Twitter SEO
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', pageTitle)
    setMeta('name', 'twitter:description', pageDescription)

    // Canonical URL
    const pageUrl =
      `${window.location.origin}${window.location.pathname}`

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    )

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }

    canonical.setAttribute('href', pageUrl)

    // STRUCTURED DATA
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Pattern Master',
      description: pageDescription,
      url: pageUrl,

      serviceType: [
        'Computerized jacket pattern designing',
        'Digital garment pattern making',
        '2D technical jacket drawings',
        '3D jacket visualization',
        'Computerized pattern grading',
      ],
    }

    let schema = document.getElementById(
      'pattern-master-schema'
    )

    if (!schema) {
      schema = document.createElement('script')
      schema.id = 'pattern-master-schema'
      schema.type = 'application/ld+json'
      document.head.appendChild(schema)
    }

    schema.textContent = JSON.stringify(structuredData)

  }, [])

  return (
    <div className="home-page">

      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-content">

          <span className="hero-tag">
            COMPUTERIZED JACKET DESIGN STUDIO
          </span>

          <h1>
            Computerized Jacket
            <span> Pattern Designing.</span>
          </h1>

          <p>
            Pattern Master specializes in computerized jacket
            pattern designing for men and women. We develop
            accurate digital jacket patterns, technical drawings
            and garment designs for leather, bomber, denim and
            casual jackets. Our focus is on clear pattern details,
            practical garment construction and professional
            digital design. Your Design, Our Expertise,
            Precise Patterns.
          </p>

          <p>
            Explore digital jacket pattern making, 2D technical
            drawings, 3D jacket visualization and CAD-based
            garment pattern development for men's and women's
            jacket styles.
          </p>

          <div className="hero-buttons">

            <a href="#collection" className="primary-btn">
              Explore Designs →
            </a>

            <a href="#about" className="secondary-btn">
              Discover More
            </a>

          </div>

          <div className="hero-stats">

            <div>
              <h3>2D</h3>
              <p>Digital Patterns</p>
            </div>

            <div>
              <h3>3D</h3>
              <p>Jacket Visualization</p>
            </div>

            <div>
              <h3>CAD</h3>
              <p>Pattern Designing</p>
            </div>

          </div>

        </div>

        <div className="hero-gallery">

          <img
            src={designImage}
            alt="Computerized jacket pattern designing workspace showing digital garment CAD software"
          />

        </div>

      </section>

      {/* ABOUT SECTION */}

      <section className="about-section" id="about">

        <div className="about-image">

          <img
            src={designImage1}
            alt="Digital garment pattern making and computerized jacket design workstation"
          />

          <div className="about-image-label">
            <span>✦</span>
            Digital Design Studio
          </div>

        </div>

        <div className="about-content">

          <span className="section-tag">
            ABOUT PATTERN MASTER
          </span>

          <h2>
            Professional Digital Jacket Pattern Making
          </h2>

          <p>
            Pattern Master provides computerized jacket pattern
            designing for men's and women's garments. Our work
            includes digital pattern pieces, technical jacket
            drawings, pattern grading and creative garment
            concepts developed with modern CAD methods.
          </p>

          <div className="about-feature">

            <span>✓</span>

            <div>
              <h3>Computerized Pattern Making</h3>
              <p>
                Digital jacket patterns and detailed pattern pieces.
              </p>
            </div>

          </div>

          <div className="about-feature">

            <span>✓</span>

            <div>
              <h3>Technical Jacket Drawings</h3>
              <p>
                Accurate front, back and side design views.
              </p>
            </div>

          </div>

          <div className="about-feature">

            <span>✓</span>

            <div>
              <h3>Digital Fashion Development</h3>
              <p>
                Creative jacket concepts with modern details.
              </p>
            </div>

          </div>

          <a href="#process" className="primary-btn about-btn">
            Learn About Our Process →
          </a>

        </div>

      </section>

      {/* EXPERTISE SECTION */}

      <section className="digital-section" id="expertise">

        <div className="section-heading">

          <span className="section-tag">
            OUR EXPERTISE
          </span>

          <h2>
            Computerized Jacket Pattern Designing Services
          </h2>

          <p>
            Modern digital tools help develop jacket patterns,
            technical drawings and detailed garment concepts.
          </p>

        </div>

        <div className="digital-grid">

          <div className="digital-card">

            <span className="digital-icon">▦</span>
            <small>01</small>

            <h3>Digital Pattern Making</h3>

            <p>
              Create jacket pattern pieces and develop garment
              shapes using computerized methods.
            </p>

          </div>

          <div className="digital-card">

            <span className="digital-icon">✎</span>
            <small>02</small>

            <h3>2D Technical Drawing</h3>

            <p>
              Prepare detailed front, back and side views
              with jacket construction details.
            </p>

          </div>

          <div className="digital-card">

            <span className="digital-icon">◇</span>
            <small>03</small>

            <h3>3D Jacket Visualization</h3>

            <p>
              Visualize jacket designs with digital shapes,
              colors and material concepts.
            </p>

          </div>

          <div className="digital-card">

            <span className="digital-icon">⌗</span>
            <small>04</small>

            <h3>Pattern Grading</h3>

            <p>
              Develop different jacket sizes through
              computerized pattern grading.
            </p>

          </div>

        </div>

      </section>

      {/* DIGITAL PORTFOLIO */}

      <section className="gallery-section" id="collection">

        <div className="section-heading">

          <span className="section-tag">
            OUR DIGITAL PORTFOLIO
          </span>

          <h2>
            Digital Jacket Pattern Design Portfolio
          </h2>

          <p>
            Explore different stages of computerized jacket
            pattern development and digital garment designing.
          </p>

        </div>

        <div className="pattern-grid">

          {designImages.map((item) => (

            <div className="pattern-card" key={item.number}>

              <div className="pattern-image">

                <img
                  src={item.image}
                  alt={`${item.title} - computerized jacket pattern design`}
                  loading="lazy"
                />

                <span className="pattern-number">
                  {item.number}
                </span>

                <span className="pattern-type">
                  {item.type}
                </span>

              </div>

              <div className="pattern-info">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <a href="#contact">
                  Explore Design →
                </a>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* MEN AND WOMEN */}

      <section className="styles-section" id="styles">

        <div className="section-heading">

          <span className="section-tag">
            JACKET PATTERN DEVELOPMENT
          </span>

          <h2>
            Men's & Women's Jacket Patterns
          </h2>

          <p>
            Computerized pattern development for different
            jacket styles and garment shapes.
          </p>

        </div>

        <div className="styles-grid">

          <div className="style-card">

            <img
              src={designImage2}
              alt="Digital CAD pattern design for men's jackets"
            />

            <div className="style-content">

              <span>MEN'S COLLECTION</span>

              <h3>Men's Jacket Patterns</h3>

              <p>
                Digital pattern concepts for leather, bomber,
                denim and casual jackets.
              </p>

              <a href="#collection">
                Explore Patterns →
              </a>

            </div>

          </div>

          <div className="style-card">

            <img
              src={designImage3}
              alt="Digital CAD pattern design for women's jackets"
            />

            <div className="style-content">

              <span>WOMEN'S COLLECTION</span>

              <h3>Women's Jacket Patterns</h3>

              <p>
                Digital pattern concepts for fitted, oversized,
                casual and fashion jackets.
              </p>

              <a href="#collection">
                Explore Patterns →
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* PROCESS SECTION */}

      <section className="process-section" id="process">

        <div className="section-heading">

          <span className="section-tag">
            HOW WE WORK
          </span>

          <h2>
            Our Jacket Pattern Designing Process
          </h2>

          <p>
            A structured approach to developing
            computerized jacket patterns.
          </p>

        </div>

        <div className="process-grid">

          <div className="process-card">

            <span>01</span>

            <h3>Design Concept</h3>

            <p>
              Start with jacket inspiration, sketches
              and design requirements.
            </p>

          </div>

          <div className="process-card">

            <span>02</span>

            <h3>Digital Pattern</h3>

            <p>
              Create the basic jacket pattern pieces
              using computerized tools.
            </p>

          </div>

          <div className="process-card">

            <span>03</span>

            <h3>Technical Development</h3>

            <p>
              Add measurements, construction lines
              and important garment details.
            </p>

          </div>

          <div className="process-card">

            <span>04</span>

            <h3>Final Presentation</h3>

            <p>
              Present the completed digital jacket
              design and pattern layout.
            </p>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="home-footer">

        <h3>
          Pattern<span>Master</span>
        </h3>

        <p>
          Computerized Jacket Pattern Designing for Men and Women |
          Digital CAD Patterns, 2D Technical Drawings and 3D Jacket Design.
        </p>

        <div className="footer-appointment">

          <h4>Book Your Online Appointment</h4>

          <p>
            Follow these simple steps to get started:
          </p>

          <ol>
            <li>Visit our Google Business Profile.</li>
            <li>Contact us for your jacket design requirements.</li>
            <li>Discuss your design and appointment schedule.</li>
            <li>Get professional jacket pattern designing services.</li>
          </ol>

          <a
            href="https://share.google/9gjFl6XzEo5pPzjHv"
            target="_blank"
            rel="noopener noreferrer"
            className="google-business-link"
          >
            Visit Our Google Business Profile →
          </a>

        </div>

        <small>
          © 2026 Pattern Master. All Rights Reserved.
        </small>

      </footer>

    </div>
  )
}

export default HomePage
