
import { FaHome, FaUser, FaBriefcase, FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import About from './about'
import MyWork from './mywork'

function Layout() {
  const [active, setActive] = useState('home')

  return (
    <>
      <nav>
        {/* Left side - Navigation links */}
        <div style={{ display: 'flex', gap: '20px' }}>
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); setActive('home') }}
            style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <FaHome /> Home
          </a>
          <a
            href="#about"
            onClick={(e) => { e.preventDefault(); setActive('about') }}
            style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <FaUser /> About
          </a>
          <a
            href="#work"
            onClick={(e) => { e.preventDefault(); setActive('work') }}
            style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <FaBriefcase /> My Work
          </a>
        </div>

        {/* Right side - Social media icons */}
        <div style={{ display: 'flex', gap: '15px' }}>
          <a href="https://github.com/Moqasim890/" style={{ color: 'white' }}><FaGithub size={24} /></a>{/* Example size */}
          <a href="https://www.linkedin.com/in/mo-mohammed-8a8672336" style={{ color: 'white' }}><FaLinkedin size={24} /></a>
          <a href="https://www.instagram.com/qm00i/" style={{ color: 'white' }}><FaInstagram size={24} /></a>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {active === 'about' && (
          <motion.section
            id="about"
            key="about-section"
            style={{ padding: '20px' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <About />
          </motion.section>
        )}
        {active === 'work' && (
          <motion.section
            id="work"
            key="work-section"
            initial={{ opacity: 0, scale: 0.95, rotateX: -10 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.95, rotateX: 10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <MyWork />
          </motion.section>
        )}
      </AnimatePresence>
      {/* For 'home', we show App's main content */}
    </>
  )
}

export default Layout
