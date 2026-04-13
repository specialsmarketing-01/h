import Link from "next/link";

/** Inner page body from `about.html` (inside #scrollsmoother-container, before footer). */
export function AboutPageMain() {
  return (
    <main>
      {/* Start Hero */}
      <section>
        <div className="ak-commmon-hero ak-style1 ak-bg" data-src="/assets/img/banner_top_all.png">
          <div className="ak-commmon-heading">
            <div className="ak-section-heading ak-style-1 ak-type-1 ak-color-1 page-top-title">
              <div className="ak-section-subtitle">
                <Link href="/">Startseite</Link> / Über uns
              </div>
              <h2 className="ak-section-title page-title-anim">Über uns</h2>
            </div>
          </div>
        </div>
      </section>
      {/* End Hero */}

      {/* Start About */}
      <section className="ak-about-bg-color">
        <div className="ak-height-150 ak-height-lg-60"></div>
        <div className="ak-about ak-style-1">
          <div className="ak-about-bg-img ak-bg">
            <img className="imagesZoom" src="/assets/img/about_bg.jpg" alt="..." />
          </div>
          <div className="ak-about-hr"></div>
          <div className="container">
            <div className="about-section ak-about-1">
              <div className="about-text-section">
                <h2 className="about-title">
                  <span className="anim-title-2">Über uns</span>
                </h2>
                <div className="ak-height-20 ak-height-lg-20"></div>
                <p className="about-subtext" style={{ fontSize: "1.15rem", color: "var(--heading-color)" }}>
                  Hari 1090 by Kumar&apos;s Kitchen – Internationale Spitzenküche im Herzen Wiens
                </p>
                <div className="ak-height-30 ak-height-lg-30"></div>
                <p className="about-subtext">
                  Willkommen bei Hari 1090, Ihrem modernen Treffpunkt für kulinarischen Genuss im 9. Bezirk von Wien.
                  Unter der Leitung des renommierten Spitzenkochs Vijay Kumar – mit über 35 Jahren Erfahrung, darunter 17
                  Jahre bei Do&Co als Formel-1-Chefkoch – vereinen wir internationale, mediterrane und indische Küche
                  auf höchstem Niveau. Unsere Gerichte werden mit Leidenschaft, Kreativität und hochwertigen Zutaten
                  zubereitet, um Ihnen ein unvergessliches Geschmackserlebnis zu bieten. Genießen Sie erlesene Weine,
                  kreative Cocktails und Barista-Kaffee in stilvollem Ambiente – ob beim entspannten Mittagessen,
                  eleganten Dinner oder in unserem sonnigen Gastgarten.
                </p>
                <div className="ak-height-50 ak-height-lg-30"></div>
                <div className="text-btn">
                  <Link href="/menu" className="text-btn1">
                    Zur Speisekarte
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End About */}

      {/* Start Testimonial */}
      <section className="container">
        <div className="ak-height-150 ak-height-lg-60"></div>
        <div className="ak-slider ak-slider-3">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div className="container">
                <div className="testimonial-section">
                  <div className="testimonial-icon-1">
                    <img src="/assets/img/testimonial_icon_l.svg" alt="..." />
                  </div>
                  <div className="testimonial-info-section">
                    <div className="testimonial-info">
                      <img src="/assets/img/testimonial_1.jpg" className="testimonial-info-img" alt="..." />
                      <h6 className="testimonial-info-title">Steven K. Roberts</h6>
                      <p className="short-title">From USA</p>
                      <p className="testimonial-info-subtitle">
                        “Their talented team of passionate chefs masterfully crafts each dish, combining the finest
                        ingredients with innovative techniques to present culinary creations that are as visually stunning
                        as they are delicious.”
                      </p>
                    </div>
                  </div>
                  <div className="testimonial-icon-1">
                    <img src="/assets/img/testimonial_icon_r.svg" alt="..." />
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="container">
                <div className="testimonial-section">
                  <div className="testimonial-icon-1">
                    <img src="/assets/img/testimonial_icon_l.svg" alt="..." />
                  </div>
                  <div className="testimonial-info-section">
                    <div className="testimonial-info">
                      <img src="/assets/img/testimonial_1.jpg" className="testimonial-info-img" alt="..." />
                      <h6 className="testimonial-info-title">Steven K. Roberts</h6>
                      <p className="short-title">From USA</p>
                      <p className="testimonial-info-subtitle">
                        “Their talented team of passionate chefs masterfully crafts each dish, combining the finest
                        ingredients with innovative techniques to present culinary creations that are as visually stunning
                        as they are delicious.”
                      </p>
                    </div>
                  </div>
                  <div className="testimonial-icon-1">
                    <img src="/assets/img/testimonial_icon_r.svg" alt="..." />
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="container">
                <div className="testimonial-section">
                  <div className="testimonial-icon-1">
                    <img src="/assets/img/testimonial_icon_l.svg" alt="..." />
                  </div>
                  <div className="testimonial-info-section">
                    <div className="testimonial-info">
                      <img src="/assets/img/testimonial_1.jpg" className="testimonial-info-img" alt="..." />
                      <h6 className="testimonial-info-title">Steven K. Roberts</h6>
                      <p className="short-title">From USA</p>
                      <p className="testimonial-info-subtitle">
                        “Their talented team of passionate chefs masterfully crafts each dish, combining the finest
                        ingredients with innovative techniques to present culinary creations that are as visually stunning
                        as they are delicious.”
                      </p>
                    </div>
                  </div>
                  <div className="testimonial-icon-1">
                    <img src="/assets/img/testimonial_icon_r.svg" alt="..." />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="ak-swiper-controll-3">
            <div className="ak-swiper-navigation-wrap">
              <div className="ak-swiper-button-prev-3">
                <button
                  className="btn-style-2 btn-size btn-style-round button-prev-next-2 rotate-svg"
                  aria-disabled="false"
                  type="button"
                >
                  <svg width="20" height="14" xmlns="http://www.w3.org/2000/svg">
                    <g stroke="#fff" fill="none" fillRule="evenodd">
                      <path d="M12.743 1.343L18.4 7l-5.657 5.657M18.4 7H.4"></path>
                    </g>
                  </svg>
                  <svg width="20" height="14" xmlns="http://www.w3.org/2000/svg">
                    <g stroke="#fff" fill="none" fillRule="evenodd">
                      <path d="M12.743 1.343L18.4 7l-5.657 5.657M18.4 7H.4"></path>
                    </g>
                  </svg>
                </button>
              </div>
              <div className="ak-swiper-button-next-3">
                <button className="btn-style-2 btn-size btn-style-round button-prev-next-2" aria-disabled="false" type="button">
                  <svg width="20" height="14" xmlns="http://www.w3.org/2000/svg">
                    <g stroke="#fff" fill="none" fillRule="evenodd">
                      <path d="M12.743 1.343L18.4 7l-5.657 5.657M18.4 7H.4"></path>
                    </g>
                  </svg>
                  <svg width="20" height="14" xmlns="http://www.w3.org/2000/svg">
                    <g stroke="#fff" fill="none" fillRule="evenodd">
                      <path d="M12.743 1.343L18.4 7l-5.657 5.657M18.4 7H.4"></path>
                    </g>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Testimonial */}

      {/* Start Opening Hour */}
      <section className="container">
        <div className="ak-height-150 ak-height-lg-60"></div>
        <div className="opening-hour type-2">
          <div className="opening-hour-img-section style-2">
            <img src="/assets/img/about_open_hour.jpg" className="imagesZoom opening-bg-img ak-bg" alt="..." />
            <div className="overlap-opening-img"></div>
          </div>
          <div className="opening-hour-text-section type-2">
            <h2 className="opening-hour-title  anim-title-2">Opening Hours</h2>
            <div className="ak-height-30 ak-height-lg-30"></div>
            <p className="opening-hour-subtext">
              Lorem to our restaurant, where culinary artistry meets exceptional dining experiences. At, we strive to
              create a gastronomic haven that.
            </p>
            <div className="ak-height-30 ak-height-lg-30"></div>
            <div className="opening-hour-date">
              <p>MO-FR 11:30-22:00</p>
              <div className="opening-hour-hr"></div>
              <p>Samstag: 12:00-22:30</p>
              <div className="opening-hour-hr"></div>
              <p>Sonntag: Ruhetag</p>
            </div>
            <div className="ak-height-70 ak-height-lg-30"></div>
            <div className="text-btn">
              <Link href="/reservations" className="text-btn1">
                Reservation
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* End  Opening Hour  */}

      <div className="ak-height-150 ak-height-lg-60"></div>
      {/* Start Video */}
      <div className="video-section">
        <img
          src="/assets/img/aboutVideoBg.jpg"
          alt="..."
          className="video-section-bg-img ak-bg imagesZoom"
          data-speed="1.1"
        />
        <div className="video-section-btn">
          <a href="https://www.youtube.com/watch?v=UsD1MhKBmD4" className="ak-video-block ak-style1 ak-video-open">
            <span className="ak-player-btn ak-accent-color">
              <span></span>
            </span>
          </a>
        </div>
      </div>
      {/* End Video */}

      {/* Vision, Mission & Anspruch (unten) */}
      <section className="ak-about-bg-color">
        <div className="ak-height-100 ak-height-lg-60"></div>
        <div className="container">
          <div className="ak-about ak-style-1 about-vision-section">
            <div className="about-section ak-about-1">
              <div className="about-text-section">
                <div className="row about-vision-grid g-4 g-lg-5 align-items-start">
                  <div className="col-lg-6">
                    <h3 className="about-heading-section">
                      Kulinarische Vielfalt mit Herz und Stil – unser Anspruch bei Hari 1090
                    </h3>
                    <div className="ak-height-25 ak-height-lg-20"></div>
                    <p className="about-subtext">
                      Unsere Vision ist es, Menschen durch außergewöhnliche Küche zu verbinden – mit Gerichten, die
                      internationale Aromen, kreative Ideen und traditionelle indische Einflüsse vereinen. Wir möchten in
                      Wien einen Ort schaffen, an dem Genuss, Gastfreundschaft und Qualität im Mittelpunkt stehen. Unsere
                      Mission ist es, jedem Gast ein besonderes Erlebnis zu bieten – mit frisch zubereiteten Speisen,
                      exzellentem Service und einer Atmosphäre, die zum Verweilen einlädt.
                    </p>
                  </div>
                  <div className="col-lg-6 about-vision-aside">
                    <h4 className="about-heading-label">Unsere Vision</h4>
                    <div className="ak-height-15 ak-height-lg-15"></div>
                    <p className="about-subtext">
                      Ein Ort, an dem internationale Aromen, Kreativität und Gastfreundschaft zu einem unvergesslichen
                      Erlebnis verschmelzen.
                    </p>
                    <div className="ak-height-30 ak-height-lg-25"></div>
                    <h4 className="about-heading-label">Unsere Mission</h4>
                    <div className="ak-height-15 ak-height-lg-15"></div>
                    <p className="about-subtext">
                      Jeden Gast mit frischen Zutaten, exzellentem Service und echter Leidenschaft für gutes und frisches
                      Essen zu begeistern.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="ak-height-100 ak-height-lg-60"></div>
      </section>
    </main>
  );
}
