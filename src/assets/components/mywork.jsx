import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import work11 from './img/work1-1.jpg'
import work12 from './img/work1-2.jpg'
import work13 from './img/work1-3.jpg'
import work14 from './img/work1-4.jpg'
import gs1 from './img/gameserver/Screenshot 2026-01-08 122622.png'
import gs2 from './img/gameserver/Screenshot 2026-01-08 122711.png'
import gs3 from './img/gameserver/Screenshot 2026-01-08 122818.png'
import gs4 from './img/gameserver/Screenshot 2026-01-08 122823.png'
import gs5 from './img/gameserver/Screenshot 2026-01-08 122827.png'
import gs6 from './img/gameserver/Screenshot 2026-01-08 122958.png'
import todo1 from './img/todoapp/Screenshot 2026-01-09 020055.png'
import todo2 from './img/todoapp/Screenshot 2026-01-09 020251.png'
import todo3 from './img/todoapp/Screenshot 2026-01-09 020708.png'
import w2ss from './img/work2page/ss.jpg'
import w22 from './img/work2page/2.jpg'
import w23 from './img/work2page/3.jpg'
import moregistry1 from './img/moregistry1.jpg'
import moregistry2 from './img/moregistry2.jpg'
import moregistry3 from './img/moregistry3.jpg'
import mo1 from './img/mo/Screenshot 2026-01-09 112805.png'
import mo2 from './img/mo/Screenshot 2026-01-09 112844.png'
import mo3 from './img/mo/Screenshot 2026-01-09 112919.png'
import mo4 from './img/mo/Screenshot 2026-01-09 112940.png'

const MyWork = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [activeImage, setActiveImage] = useState({})

  const handleImageChange = (projectId, imageIndex) => {
    setActiveImage(prev => ({ ...prev, [projectId]: imageIndex }))
  }

  const projects = [
    {
      id: 5,
      title: 'MoRegistry Documentregistratie (Laravel)',
      description: 'Dit project is een Laravel-applicatie, bedoeld als een documentregistratiesysteem ("MoRegistry").\n\nBelangrijkste functionaliteiten:\n\n- Gebruikersbeheer: accounts, rollen, rechten\n- Documentbeheer: uploaden, metadata, categorieën, tags\n- Versiebeheer: documenthistorie, rollback\n- Toegangslogboeken: wie heeft wat bekeken/bewerkt\n- Toegangsbeleid: rechten per gebruiker/groep\n- Gedeelde links: documenten veilig delen\n- Vervalregels: automatische archivering/verwijdering\n\nGeschikt voor organisaties die documenten veilig willen beheren, delen en volgen.',
      tech: ['Laravel', 'PHP', 'MySQL', 'Documentbeheer', 'Auditlog', 'RBAC', 'Tags', 'REST API'],
      gradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)',
      images: [mo1, mo2, mo3, mo4],
      link: 'https://mo-registry.replit.app',
      github: 'https://github.com/Moqasim890/-MoRegistry',
      discord: ''
    },
    {
      id: 4,
      title: 'Todo App (Laravel)',
      description: 'Dit is een moderne Todo App gebouwd met Laravel. Je kunt hiermee eenvoudig je taken organiseren, bijhouden en filteren. De app biedt:\n\n- Taken aanmaken, bewerken en verwijderen\n- Categorieën en status (open, bezig, afgerond) voor elke taak\n- Agenda-weergaven: filter taken per dag, week, maand of volledige agenda\n- Dashboard met statistieken: aantal taken, status, categorieën\n- Profielbeheer: eigen account, wachtwoord wijzigen, account verwijderen\n- Veiligheid: elke gebruiker ziet alleen zijn eigen taken\n- Responsive design: werkt op mobiel en desktop\n- Moderne uitstraling: frisse kleuren, overzichtelijke kaarten en knoppen\n\nIdeaal voor iedereen die overzicht wil houden over zijn taken en productiviteit!',
      tech: ['Laravel', 'PHP', 'MySQL', 'Responsive Design', 'Authentication', 'Dashboard'],
      gradient: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)',
      images: [todo1, todo2, todo3],
      link: 'https://todo-apps.replit.app/', 
      github: 'https://github.com/Moqasim890/todo-app',
      discord: ''
    },
    {
      id: 1,
      title: 'Pokémon API React App',
      description: 'Een React-applicatie die data ophaalt van een externe Pokémon API. Dit leerproject focust op API-integratie, state management en data rendering in React. Gedeployed via Firebase Hosting.',
      tech: ['React', 'API Integration', 'Firebase', 'JavaScript'],
      gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFD93D 100%)',
      images: [work11, work12, work13, work14],
      link: 'https://lnkd.in/eMFjm6NP',
      github: 'https://github.com/Moqasim890',
      discord: ''
    },
    {
      id: 2,
      title: 'Arma Reforger Game Server',
      description: 'Actieve Arma Reforger server met focus op performance, stabiliteit, speler support en modbeheer. Inclusief monitoring, back-ups, netwerk tuning en snelle incident-respons.',
      tech: ['Serverbeheer', 'Performance Tuning', 'Monitoring', 'Networking'],
      gradient: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      images: [gs1, gs2, gs5, gs6],
      link: '',
      github: '',
      discord: 'https://discord.gg/UDvdk5T4NE'
    },
    {
      id: 3,
      title: 'Login & Dashboard Systeem',
      description: 'Een compleet inlog- en registratiesysteem met een functioneel dashboard en een clean home page. Dit leerproject demonstreert user authentication, sessie management en front-end/back-end integratie.',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      gradient: 'linear-gradient(135deg, #8E2DE2 0%, #4A00E0 100%)',
      images: [w2ss, w22, w23],
      link: 'https://lnkd.in/eu3F8zZu',
      github: 'https://lnkd.in/eyWVP3M3',
      discord: ''
    },
    // Voeg hier meer projecten toe
  ]

  // Auto-scroll images
  useEffect(() => {
    const interval = setInterval(() => {
      projects.forEach(project => {
        if (project.images && project.images.length > 1) {
          setActiveImage(prev => {
            const currentIndex = prev[project.id] || 0
            const nextIndex = (currentIndex + 1) % project.images.length
            return { ...prev, [project.id]: nextIndex }
          })
        }
      })
    }, 3000) // Change image every 3 seconds

    return () => clearInterval(interval)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 18,
        duration: 0.5
      }
    }
  }

  return (
    <section className="mywork">
      <motion.div 
        className="mywork__header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <h1>Mijn Portfolio</h1>
        <p>Een showcase van mijn projecten en expertise</p>
      </motion.div>

      <motion.div 
        className="mywork__grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className="project-card"
            variants={cardVariants}
            onHoverStart={() => setHoveredIndex(index)}
            onHoverEnd={() => setHoveredIndex(null)}
            whileHover={{
              scale: 1.03,
              transition: { duration: 0.3, type: "spring", stiffness: 120 }
            }}
            style={{
              background: project.gradient,
              transformStyle: "preserve-3d",
              perspective: "800px"
            }}
          >
            <div className="project-card__image">
              {project.images && project.images.length > 0 && (
                <>
                  <img 
                    src={project.images[activeImage[project.id] || 0]} 
                    alt={`${project.title} screenshot ${(activeImage[project.id] || 0) + 1}`} 
                  />
                  <div className="image-dots">
                    {project.images.map((_, idx) => (
                      <button
                        key={idx}
                        className={`dot ${(activeImage[project.id] || 0) === idx ? 'active' : ''}`}
                        onClick={(e) => {
                          e.preventDefault()
                          handleImageChange(project.id, idx)
                        }}
                        aria-label={`Show image ${idx + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <motion.div
              className="project-card__content"
              animate={{
                y: hoveredIndex === index ? -5 : 0
              }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {/* Extra info block for Todo App */}
              <motion.div 
                className="project-card__tech"
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  opacity: hoveredIndex === index ? 1 : 0.7,
                  y: hoveredIndex === index ? 0 : 10
                }}
                transition={{ delay: 0.1 }}
              >
                {project.tech.map((tech, i) => (
                  <motion.span 
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>

              <div className="project-card__links">
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-link">
                    Live Demo
                  </a>
                )}
                {project.discord && (
                  <a href={project.discord} target="_blank" rel="noopener noreferrer" className="btn-link">
                    Discord
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-link">
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>

            <motion.div 
              className="project-card__glow"
              animate={{
                opacity: hoveredIndex === index ? 1 : 0,
                scale: hoveredIndex === index ? 1.5 : 1
              }}
              transition={{ duration: 0.4 }}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default MyWork
