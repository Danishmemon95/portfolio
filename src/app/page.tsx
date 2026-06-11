'use client'

import styles from './page.module.css'
import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Scene from '@/components/Scene'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useGSAP(() => {
    // Only run GSAP animations after the component is fully mounted to ensure DOM targets exist
    if (!mounted) return;

    const mm = gsap.matchMedia();

    // Desktop only scroll animations
    mm.add("(min-width: 1025px)", () => {
      // Fade out Hero elements when scrolling down
      gsap.to(".hero-left-col", {
        scrollTrigger: {
          trigger: "#hero-section",
          start: "top top",
          end: "50% top",
          scrub: true,
        },
        opacity: 0,
        x: -80,
      })

      gsap.to(".hero-right-col", {
        scrollTrigger: {
          trigger: "#hero-section",
          start: "top top",
          end: "50% top",
          scrub: true,
        },
        opacity: 0,
        x: 80,
      })

      gsap.to(".hero-scroll-col", {
        scrollTrigger: {
          trigger: "#hero-section",
          start: "top top",
          end: "20% top",
          scrub: true,
        },
        opacity: 0,
        y: 30,
      })

      // Fade out About Card
      gsap.to(".about-card", {
        scrollTrigger: {
          trigger: "#about-section",
          start: "center top",
          end: "bottom top",
          scrub: true,
        },
        opacity: 0,
        y: -50,
      })
      
      // Fade out Skills Card
      gsap.to(".skills-card", {
        scrollTrigger: {
          trigger: "#skills-section",
          start: "center top",
          end: "bottom top",
          scrub: true,
        },
        opacity: 0,
        y: -50,
      })

      // Horizontal scroll for projects
      gsap.to(".projects-track", {
        scrollTrigger: {
          trigger: "#projects-section",
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
        x: () => {
          const track = document.querySelector(".projects-track");
          if (track) {
            // Slide left by the overflow width (track width minus visible width offset)
            return -(track.scrollWidth - window.innerWidth * 0.85);
          }
          return -800;
        },
        ease: "none",
      })

      // Fade out Projects elements on exit
      gsap.to(".projects-header, .projects-track", {
        scrollTrigger: {
          trigger: "#projects-section",
          start: "bottom center",
          end: "bottom top",
          scrub: true,
        },
        opacity: 0,
        y: -50,
      })
    });

    // Fade in animations shared by both mobile & desktop triggers
    // Fade in About Card
    gsap.fromTo(".about-card", 
      { opacity: 0, y: 50 },
      {
        scrollTrigger: {
          trigger: "#about-section",
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
        opacity: 1,
        y: 0,
      }
    )
    
    // Fade in Skills Card
    gsap.fromTo(".skills-card", 
      { opacity: 0, y: 50 },
      {
        scrollTrigger: {
          trigger: "#skills-section",
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
        opacity: 1,
        y: 0,
      }
    )

    // Fade in Projects Header and Track on entrance
    gsap.fromTo(".projects-header",
      { opacity: 0, y: 30 },
      {
        scrollTrigger: {
          trigger: "#projects-section",
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
        opacity: 1,
        y: 0,
      }
    )

    gsap.fromTo(".projects-track",
      { opacity: 0, y: 50 },
      {
        scrollTrigger: {
          trigger: "#projects-section",
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
        opacity: 1,
        y: 0,
      }
    )

    // Fade in Contact Card
    gsap.fromTo(".contact-card",
      { opacity: 0, y: 50 },
      {
        scrollTrigger: {
          trigger: "#contact-section",
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
        opacity: 1,
        y: 0,
      }
    )

    return () => mm.revert();
  }, { scope: containerRef, dependencies: [mounted] })

  return (
    <main className={styles.main} ref={containerRef}>
      <div className={styles.canvasContainer}>
        {mounted && <Scene />}
      </div>

      {/* Floating Glass Header */}
      <header className={styles.navbar}>
        <div className={styles.logo}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="url(#logo-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="url(#logo-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="url(#logo-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <defs>
              <linearGradient id="logo-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--accent-cyan)"/>
                <stop offset="0.5" stopColor="var(--accent-indigo)"/>
                <stop offset="1" stopColor="var(--accent-violet)"/>
              </linearGradient>
            </defs>
          </svg>
          <span>DANISH LOYA</span>
        </div>
        <nav className={styles.navLinks}>
          <a href="#hero-section" className={styles.navLink}>Home</a>
          <a href="#about-section" className={styles.navLink}>About</a>
          <a href="#skills-section" className={styles.navLink}>Skills</a>
          <a href="#projects-section" className={styles.navLink}>Projects</a>
          <a href="#contact-section" className={styles.navLink}>Contact</a>
        </nav>
        <button className={styles.navCta} onClick={() => {
          document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
        }}>
          Let's Talk
        </button>
        <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className={`${styles.burgerLine} ${menuOpen ? styles.line1Open : ''}`}></span>
          <span className={`${styles.burgerLine} ${menuOpen ? styles.line2Open : ''}`}></span>
          <span className={`${styles.burgerLine} ${menuOpen ? styles.line3Open : ''}`}></span>
        </button>
      </header>

      {/* Mobile Glass Menu Overlay */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <nav className={styles.mobileNavLinks}>
            <a href="#hero-section" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about-section" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>About</a>
            <a href="#skills-section" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#projects-section" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#contact-section" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Contact</a>
            <button className={styles.mobileNavCta} onClick={() => {
              setMenuOpen(false);
              document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Let's Talk
            </button>
          </nav>
        </div>
      )}
      
      {/* Native Sticky Scrolling Layout */}
      <div className={styles.contentOverlay}>
        
        {/* HERO SECTION */}
        <section id="hero-section" className={`${styles.section} ${styles.heroSection}`}>
          <div className={styles.stickyContainer}>
            <div className={styles.heroGrid}>
              
              {/* Left Column: Headline and Actions */}
              <div className={`${styles.heroContent} hero-left-col`}>
                <div className={styles.heroBadge}>
                  <span className="pulsing-dot"></span>
                  <span>Available for custom projects</span>
                </div>
                <h1 className={styles.heroTitle}>
                  I build things <br />
                  <span className="gradient-text">that actually helps</span>
                </h1>
                <p className={styles.heroSubtitle}>
                  I engineer high-performance web applications, combining robust server architectures with modern, interactive user interfaces.
                </p>
                <div className={styles.btnGroup}>
                  <button className={styles.primaryBtn} onClick={() => {
                    document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}>
                    Explore Work
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <button className={styles.secondaryBtn} onClick={() => {
                    document.getElementById('skills-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}>
                    My Tech Stack
                  </button>
                </div>
              </div>

              {/* Right Column: Credentials Panel */}
              <div className={`${styles.statsCard} glass-card hero-right-col`}>
                <div className={styles.statsTitle}>
                  <span>ARCHITECT LOGS</span>
                  <span className={styles.statsPulse}></span>
                </div>
                <div className={styles.statsList}>
                  <div className={styles.statsItem}>
                    <span className={styles.statsNum}>01 / DATA LAYER</span>
                    <span className={styles.statsLabel}>MongoDB & MySQL</span>
                    <span className={styles.statsDesc}>Designing scalable databases and high-availability schemas with Mongoose and relational modeling.</span>
                  </div>
                  <div className={styles.statsItem}>
                    <span className={styles.statsNum}>02 / ENGINE LAYER</span>
                    <span className={styles.statsLabel}>Node.js & Express</span>
                    <span className={styles.statsDesc}>Deploying secure RESTful APIs, JWT authentication gateways, and real-time Socket.io servers.</span>
                  </div>
                  <div className={styles.statsItem}>
                    <span className={styles.statsNum}>03 / CLIENT LAYER</span>
                    <span className={styles.statsLabel}>React & TypeScript</span>
                    <span className={styles.statsDesc}>Creating seamless client experiences with React.js, Zustand state management, and Tailwind CSS.</span>
                  </div>
                </div>
              </div>
              
            </div>
            
            {/* Scroll Mouse Indicator */}
            <div className={`${styles.scrollIndicator} hero-scroll-col`}>
              <div className={styles.mouse}>
                <div className={styles.wheel}></div>
              </div>
              <span className={styles.scrollText}>Scroll to explore</span>
            </div>
            
          </div>
        </section>
        
        {/* ABOUT SECTION */}
        <section id="about-section" className={`${styles.section} ${styles.aboutSection}`}>
          <div className={`${styles.stickyContainer} ${styles.aboutContainer}`}>
            <div className="glass-card about-card" style={{ padding: '3rem', width: '90%', maxWidth: '550px' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>About Danish Loya</h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.6 }}>
                I am a Full Stack Developer with 1+ year of hands-on experience building and shipping production-grade web applications. I specialize in building real-time collaboration platforms, modular state stores, and scalable API services.
              </p>
              <p style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', lineHeight: 1.6, fontWeight: 500 }}>
                Scroll down to see my full technical arsenal and features of featured projects.
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills-section" className={`${styles.section} ${styles.skillsSection}`}>
          <div className={`${styles.stickyContainer} ${styles.skillsContainer}`}>
            <div className={`${styles.skillsCard} glass-card skills-card`}>
              <h2 className={styles.skillsTitle}>Technical Arsenal</h2>
              <p className={styles.skillsSubtitle}>A curated set of technologies and tools I use to bring digital products to life.</p>
              
              <div className={styles.skillsGrid}>
                {/* Languages & Databases */}
                <div className={styles.skillCategoryCard}>
                  <h3 className={styles.skillCategoryTitle}>Languages & Databases</h3>
                  <div className={styles.skillBadgeGroup}>
                    <span className={styles.skillBadge}>JavaScript (ES6+)</span>
                    <span className={styles.skillBadge}>TypeScript</span>
                    <span className={styles.skillBadge}>Node.js</span>
                    <span className={styles.skillBadge}>MongoDB</span>
                    <span className={styles.skillBadge}>Mongoose</span>
                    <span className={styles.skillBadge}>MySQL</span>
                    <span className={styles.skillBadge}>HTML5 & CSS3</span>
                  </div>
                </div>

                {/* Frontend Frameworks */}
                <div className={styles.skillCategoryCard}>
                  <h3 className={styles.skillCategoryTitle}>Frontend Architecture</h3>
                  <div className={styles.skillBadgeGroup}>
                    <span className={styles.skillBadge}>React.js</span>
                    <span className={styles.skillBadge}>Redux (RTK)</span>
                    <span className={styles.skillBadge}>Zustand</span>
                    <span className={styles.skillBadge}>TanStack Query</span>
                    <span className={styles.skillBadge}>Tailwind CSS</span>
                    <span className={styles.skillBadge}>ShadCN UI</span>
                    <span className={styles.skillBadge}>Radix UI</span>
                    <span className={styles.skillBadge}>Bootstrap</span>
                  </div>
                </div>

                {/* Backend & Dev Tools */}
                <div className={styles.skillCategoryCard}>
                  <h3 className={styles.skillCategoryTitle}>Backend & Tooling</h3>
                  <div className={styles.skillBadgeGroup}>
                    <span className={styles.skillBadge}>Express.js</span>
                    <span className={styles.skillBadge}>REST API Design</span>
                    <span className={styles.skillBadge}>JWT Authentication</span>
                    <span className={styles.skillBadge}>Socket.io</span>
                    <span className={styles.skillBadge}>Git & GitHub</span>
                    <span className={styles.skillBadge}>Postman</span>
                    <span className={styles.skillBadge}>Cloudinary</span>
                    <span className={styles.skillBadge}>Render & Netlify</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects-section" className={`${styles.section} ${styles.projectsSection}`}>
          <div className={`${styles.stickyContainer} ${styles.projectsContainer}`}>
            
            {/* Section Header */}
            <div className="projects-header" style={{ maxWidth: '800px', marginBottom: '2.5rem', paddingLeft: '10%' }}>
              <h2 style={{ fontSize: '3rem', color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
                Featured Projects
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                A selection of full-stack platforms engineered for performance, scale, and real-time collaboration.
              </p>
            </div>

            {/* Horizontal Scroll Track */}
            <div style={{ width: '100%', overflow: 'visible' }}>
              <div className={`${styles.projectsTrack} projects-track`}>
                
                {/* Project 1 */}
                <div className={styles.projectCard}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <h3 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>ChatHive</h3>
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', background: 'rgba(0, 242, 254, 0.08)', border: '1px solid rgba(0, 242, 254, 0.15)', padding: '0.2rem 0.6rem', borderRadius: '6px', fontWeight: 600 }}>Real-Time Messaging</span>
                    </div>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Architected a real-time messaging system with one-to-one chat, persistent history, and live presence indicators. Features JWT-based authentication and Cloudinary integration with client-side media compression.
                    </p>
                  </div>
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Socket.io</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Zustand</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Express</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>MongoDB</span>
                    </div>
                    <div className={styles.projectLinkGroup}>
                      <a href="https://github.com/Danishmemon95/ChatHive" target="_blank" rel="noreferrer" className={styles.projectLink}>
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                        Code base
                      </a>
                      <a href="https://chathive-glb5.onrender.com" target="_blank" rel="noreferrer" className={styles.projectLink}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>

                {/* Project 2 */}
                <div className={styles.projectCard}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <h3 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>DocSpace</h3>
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', background: 'rgba(0, 242, 254, 0.08)', border: '1px solid rgba(0, 242, 254, 0.15)', padding: '0.2rem 0.6rem', borderRadius: '6px', fontWeight: 600 }}>Block-Oriented Editor</span>
                    </div>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Designed and developed a Notion-style block notes platform using BlockNote. Supports rich text, drag-and-drop hierarchy, and debounced auto-saves to slash API load by ~80% during active editing.
                    </p>
                  </div>
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>React</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>BlockNote</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Zustand</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Debounce</span>
                    </div>
                    <div className={styles.projectLinkGroup}>
                      <a href="https://github.com/Danishmemon95/Docspace" target="_blank" rel="noreferrer" className={styles.projectLink}>
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                        Code base
                      </a>
                      <a href="https://docspace-107g.onrender.com/" target="_blank" rel="noreferrer" className={styles.projectLink}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>

                {/* Project 3 */}
                <div className={styles.projectCard}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <h3 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>QuickMart</h3>
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', background: 'rgba(0, 242, 254, 0.08)', border: '1px solid rgba(0, 242, 254, 0.15)', padding: '0.2rem 0.6rem', borderRadius: '6px', fontWeight: 600 }}>E-Commerce Store</span>
                    </div>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Developed a full-stack e-commerce site with product flows, role-based admin dash, order syncs, and RTK-Query caching to minimize redundant fetches and optimize response times.
                    </p>
                  </div>
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>Redux Toolkit</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>RTK Query</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>JWT</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>REST API</span>
                    </div>
                    <div className={styles.projectLinkGroup}>
                      <a href="https://github.com/Danishmemon95/E-com-QuickMart" target="_blank" rel="noreferrer" className={styles.projectLink}>
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                        Code base
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>
            
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact-section" className={`${styles.section} ${styles.contactSection}`}>
          <div className={`${styles.stickyContainer} ${styles.contactContainer}`}>
            <div className="glass-card contact-card" style={{ padding: '3rem', width: '90%', maxWidth: '500px' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Get in Touch</h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Ready to build something amazing? Reach out at <strong>danishmemon681@gmail.com</strong> or send a message below.
              </p>
              
              <input type="email" placeholder="Your Email" style={{ width: '100%', padding: '1rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.5)', color: '#fff', outline: 'none' }} />
              <textarea placeholder="Your Message" rows={4} style={{ width: '100%', padding: '1rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.5)', color: '#fff', outline: 'none' }} />
              <button style={{
                width: '100%',
                padding: '1rem',
                background: '#fff',
                color: '#000',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Send Message
              </button>

              <div className={styles.socialLinks}>
                <a href="https://linkedin.com/in/danish-loya-9555d" target="_blank" rel="noreferrer" className={styles.socialIcon}>
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                  LinkedIn
                </a>
                <a href="https://github.com/Danishmemon95" target="_blank" rel="noreferrer" className={styles.socialIcon}>
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
        
      </div>
    </main>
  );
}
