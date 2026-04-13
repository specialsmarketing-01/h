import Link from "next/link";

/** Extracted from `index.html` — structure and classes unchanged; internal routes use `Link`. */
export function Header() {
  return (
    <header className="ak-site_header ak-style1 ak-sticky_header ak-site_header_full_width">
      <div className="header-top">
        <div className="wrapper">
          <div className="header-logo">
            <Link href="/reservations" className="logo">
              Tischreservierung
            </Link>
          </div>
          <div className="center-log">
            <Link href="/">
              <img src="/assets/img/Hari1090-Logo.svg" alt="..." />
            </Link>
          </div>
          <button className="ak-menu-toggle" id="akMenuToggle" type="button">
            <svg viewBox="0 0 20 15" width="40px" height="30px" className="ak-menu-icon">
              <path d="M20,2 L2,2" className="bar-1"></path>
              <path d="M2,7 L20,7" className="bar-2"></path>
              <path d="M30,12 L2,12" className="bar-3"></path>
            </svg>
          </button>
          <ul className="top-main-menu">
            <li className="top-main-menu-li">
              <Link href="/">Startseite</Link>
              <img className="top-main-menu-img" src="/assets/img/fullWM_1.jpg" alt="..." />
            </li>
            <li className="top-main-menu-li">
              <Link href="/about">Über uns</Link>
              <img className="top-main-menu-img" src="/assets/img/fullWM_about.jpg" alt="..." />
            </li>
            <li className="top-main-menu-li">
              <Link href="/menu">Speisekarte</Link>
              <img className="top-main-menu-img menu-img" src="/assets/img/fullWM_menu.jpg" alt="..." />
            </li>
            <li className="top-main-menu-li">
              <Link href="/meet-the-chef">CHEF</Link>
              <img className="top-main-menu-img" src="/assets/img/fullWM_chef.jpg" alt="..." />
            </li>
            <li className="top-main-menu-li">
              <Link href="/contact">Kontakt</Link>
              <img className="top-main-menu-img" src="/assets/img/fullWM_contact.jpg" alt="..." />
            </li>
          </ul>
        </div>
      </div>
      <div className="nav-bar-border"></div>
      <div className="ak-main_header">
        <div className="container">
          <div className="ak-main_header_in">
            <div className="ak-main_header_left">
              <Link className="ak-site_branding" href="/">
                <img src="/assets/img/Hari1090-Logo.svg" alt="..." />
              </Link>
            </div>
            <div className="ak-main_header_right">
              <div className="ak-nav ak-medium">
                <ul className="ak-nav_list">
                  <li>
                    <Link href="/" data-key="nav_home">
                      Startseite
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" data-key="nav_about">
                      Über uns
                    </Link>
                  </li>
                  <li>
                    <Link href="/menu" data-key="nav_menu">
                      Speisekarte
                    </Link>
                  </li>
                  <li>
                    <Link href="/meet-the-chef" data-key="nav_chef">
                      CHEF
                    </Link>
                  </li>
                  <li>
                    <Link href="/portfolio" data-key="nav_portfolio">
                      Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link href="/catering" data-key="nav_catering">
                      Catering
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" data-key="nav_blog">
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="/gallery" data-key="nav_gallery">
                      Galerie
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" data-key="nav_contact">
                      Kontakt
                    </Link>
                  </li>
                  <li className="lang-switcher">
                    <button type="button" data-lang="de">
                      DE
                    </button>
                    <button type="button" data-lang="en">
                      EN
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
