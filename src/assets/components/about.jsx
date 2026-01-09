import React from 'react'
import img from '../components/img/mo.jpg'

const About = () => {
  return (
    <section className="about">
      <div className="about__container">
        <div className="about__photo">
          {/* Plaats je foto als /public/Mo.jpg */}
          <img
            src={img}
            alt="Mo Mahmmed"
            loading="lazy"
          />
        </div>

        <div className="about__content">
          <h1>Over mij</h1>
          <p>
            Mijn naam is <strong>Mo Mahmmed</strong> en ik ben een gemotiveerde
            Software Developer in opleiding met een sterke interesse in technologie,
            softwareontwikkeling en gaming-infrastructuur. Momenteel volg ik de opleiding
            <strong> MBO Niveau 4 Software Development (versneld)</strong> in Woerden. Ik combineer
            technische kennis met praktische ervaring en een servicegerichte houding.
          </p>

          <p>
            Ik heb ervaring met front-end en back-end webdevelopment: het bouwen van websites
            met HTML, CSS, JavaScript, PHP, MySQL en Laravel. Daarnaast heb ik gewerkt met
            WordPress en basiservaring opgedaan met game development in Unity.
          </p>

          <p>
            Naast softwareontwikkeling beheer en onderhoud ik een actieve game server voor
            <strong> Arma Reforger</strong>. Ik richt mij op serverconfiguratie, onderhoud, stabiliteit,
            performance en het ondersteunen van spelers. Deze ervaring heeft mijn kennis van
            netwerken, serverbeheer en probleemoplossing verder versterkt.
          </p>

          <p>
            Als IT Support Medewerker analyseer ik technische problemen snel en communiceer ik
            duidelijk met gebruikers. Ik werk gestructureerd, ben flexibel en functioneer goed
            binnen teamverband. Mijn doel is om mij verder te ontwikkelen als software developer
            en IT-professional, en bij te dragen aan innovatieve, betrouwbare en schaalbare
            digitale oplossingen.
          </p>

          <h2>Wat ik kan doen</h2>
          <ul className="about__list">
            <li>Webdevelopment (Front-end & Back-end)</li>
            <li>Werken met databases (MySQL)</li>
            <li>Applicaties bouwen met Laravel</li>
            <li>WordPress websites ontwikkelen en beheren</li>
            <li>IT-support & technische probleemoplossing</li>
            <li>Game server beheer en onderhoud</li>
            <li>Basis game development met Unity</li>
            <li>Versiebeheer met Git</li>
          </ul>

          <h2>Talen</h2>
          <ul className="about__list">
            <li>Arabisch</li>
            <li>Koerdisch</li>
            <li>Engels</li>
            <li>Nederlands</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About