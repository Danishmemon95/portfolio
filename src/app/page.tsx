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

  useEffect(() => {
    setMounted(true)
  }, [])

  useGSAP(() => {
    // Only run GSAP animations after the component is fully mounted to ensure DOM targets exist
    if (!mounted) return;

    // Fade out Hero Card natively when scrolling down its section
    gsap.to(".hero-card", {
      scrollTrigger: {
        trigger: "#hero-section",
        start: "top top",
        end: "center top",
        scrub: true,
      },
      opacity: 0,
      y: -50,
    })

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

    // Fade in Projects Card
    gsap.fromTo(".projects-card",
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

    // Fade out Projects Card
    gsap.to(".projects-card", {
      scrollTrigger: {
        trigger: "#projects-section",
        start: "center top",
        end: "bottom top",
        scrub: true,
      },
      opacity: 0,
      y: -50,
    })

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

  }, { scope: containerRef, dependencies: [mounted] })

  return (
    <main className={styles.main} ref={containerRef}>
      <div className={styles.canvasContainer}>
        {mounted && <Scene />}
      </div>
      
      {/* Native Sticky Scrolling Layout */}
      <div className={styles.contentOverlay}>
        
        {/* HERO SECTION */}
        <section id="hero-section" style={{ height: '200vh', position: 'relative' }}>
          <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-card hero-card" style={{ padding: '3rem', textAlign: 'center', width: '90%', maxWidth: '600px' }}>
              <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 600, letterSpacing: '-0.02em', color: '#fff' }}>
                Hi, I'm <span style={{ color: 'var(--accent-light)' }}>Your Name</span>.
              </h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
                Full-Stack MERN Developer specializing in high-performance architecture and premium user experiences.
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Scroll to explore ⬇</p>
            </div>
          </div>
        </section>
        
        {/* ABOUT SECTION */}
        <section id="about-section" style={{ height: '200vh', position: 'relative' }}>
          <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', paddingLeft: '10%' }}>
            <div className="glass-card about-card" style={{ padding: '3rem', width: '90%', maxWidth: '500px' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#fff' }}>The Skill Core</h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.6 }}>
                My expertise is built on the MERN stack. I design scalable MongoDB architectures, build robust Express APIs, develop dynamic React interfaces, and tie it all together with Node.js.
              </p>
              <p style={{ fontSize: '1.1rem', color: 'var(--accent-light)', lineHeight: 1.6, fontWeight: 500 }}>
                Watch the cube explode into its core components.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects-section" style={{ height: '200vh', position: 'relative' }}>
          <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-card projects-card" style={{ padding: '2rem', textAlign: 'center', width: '90%', maxWidth: '800px' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#fff' }}>Project Gallery</h2>
              <p style={{ color: 'var(--text-secondary)' }}>A museum of my finest work, hovering on frosted glass pedestals.</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem', textAlign: 'left', gap: '1rem' }}>
                <div style={{ flex: 1, padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h3 style={{ color: '#fff' }}>E-Commerce</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Next.js, MongoDB, Stripe</p>
                </div>
                <div style={{ flex: 1, padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h3 style={{ color: '#fff' }}>Dashboard</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>React, Express, Chart.js</p>
                </div>
                <div style={{ flex: 1, padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h3 style={{ color: '#fff' }}>Social App</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Node, Socket.io, Redis</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact-section" style={{ height: '100vh', position: 'relative' }}>
          <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: '10%' }}>
            <div className="glass-card contact-card" style={{ padding: '3rem', width: '90%', maxWidth: '500px' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#fff' }}>Get in Touch</h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
                Ready to build something amazing? Send me a message.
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
            </div>
          </div>
        </section>
        
      </div>
    </main>
  );
}
