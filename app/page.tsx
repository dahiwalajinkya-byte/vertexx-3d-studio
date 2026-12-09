"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Instagram, Menu, Play, Sparkles } from "lucide-react";

const projects = [
  { no: "01", type: "RESIDENTIAL · EXTERIOR", title: "The Tropical Residence", image: "/images/project-01.jpg" },
  { no: "02", type: "HOSPITALITY · INTERIOR", title: "A Quiet Luxury", image: "/images/project-02.jpg" },
  { no: "03", type: "COMMERCIAL · EXTERIOR", title: "The Urban Landmark", image: "/images/project-03.jpg" },
];

const services = [
  ["01", "Architectural CGI", "Photorealistic exterior visualisation that brings architectural concepts to life."],
  ["02", "Interior Visualisation", "Atmospheric, detailed interior imagery shaped around material and light."],
  ["03", "3D Walkthroughs", "Immersive cinematic journeys through spaces before they are built."],
  ["04", "Animation & Film", "Visual storytelling for residential, commercial and hospitality projects."],
];

export default function Home() {
  return (
    <main>
      <header className="nav">
        <a className="brand" href="#" aria-label="Vertexx home">
          <span className="brand-mark">V.</span>
          <span className="brand-name">VERTEXX <small>3D STUDIO</small></span>
        </a>
        <nav className="desktop-nav">
          <a href="#work">WORK</a><a href="#services">SERVICES</a><a href="#studio">STUDIO</a><a href="#contact">CONTACT</a>
        </nav>
        <a className="nav-cta" href="#contact">START A PROJECT <ArrowUpRight size={15} /></a>
        <button className="mobile-menu" aria-label="Menu"><Menu /></button>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            ARCHITECTURAL VISUALISATION · AMBAJOGAI, INDIA
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .1 }}>
            SPACES, <em>BEYOND</em><br />IMAGINATION.
          </motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}>
            <p>We transform architectural ideas into<br />powerful visual experiences.</p>
            <a className="round-link" href="#work" aria-label="Explore projects"><ArrowDownRight /></a>
          </motion.div>
        </div>
        <div className="hero-index">01 / 04</div>
        <div className="hero-caption">VISUALISING WHAT’S NEXT.</div>
      </section>

      <section className="intro section-pad" id="studio">
        <div className="section-label"><span>01</span> THE STUDIO</div>
        <div className="intro-copy">
          <p className="eyebrow dark">IDEAS INTO EXPERIENCE</p>
          <h2>We give form to<br /><em>your vision.</em></h2>
          <div className="intro-lower">
            <p>VERTEXX 3D STUDIO is an architectural visualisation studio creating compelling imagery and cinematic walkthroughs for architects, developers and designers.</p>
            <a className="text-link" href="#contact">GET TO KNOW US <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-head">
          <div><div className="section-label"><span>02</span> SELECTED WORK</div><h2>Made to be <em>seen.</em></h2></div>
          <p>A selection of spaces, stories<br />and visual explorations.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, i) => (
            <motion.article className={`project project-${i + 1}`} key={project.no} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }}>
              <div className="project-image">
                <Image src={project.image} alt={project.title + " architectural visualisation"} fill sizes="(max-width: 800px) 100vw, 50vw" />
                <span className="project-no">{project.no}</span><span className="project-open"><ArrowUpRight /></span>
              </div>
              <div className="project-meta"><span>{project.type}</span><h3>{project.title}</h3></div>
            </motion.article>
          ))}
        </div>
        <p className="placeholder-note">Portfolio preview images are placeholders. Replace them with your original renders in <code>public/images</code>.</p>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-label light-label"><span>03</span> WHAT WE DO</div>
        <div className="services-layout">
          <h2>Visuals that<br /><em>move you.</em></h2>
          <div className="service-list">
            {services.map(([no, title, desc]) => <div className="service-row" key={no}>
              <span className="service-no">{no}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight className="service-arrow" />
            </div>)}
          </div>
        </div>
      </section>

      <section className="statement section-pad">
        <Sparkles size={19} strokeWidth={1.2} />
        <p>GREAT ARCHITECTURE<br />DESERVES <em>GREAT VISUALS.</em></p>
        <span>LET’S CREATE SOMETHING MEANINGFUL.</span>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="section-label"><span>04</span> HAVE A PROJECT?</div>
        <div className="contact-main">
          <h2>Let’s make your<br /><em>vision visible.</em></h2>
          <a className="contact-button" href="https://wa.me/91XXXXXXXXXX?text=Hello%20VERTEXX%203D%20STUDIO%2C%20I%20have%20a%20project%20inquiry." target="_blank" rel="noreferrer">
            DISCUSS YOUR PROJECT <ArrowUpRight />
          </a>
        </div>
        <div className="contact-details">
          <div><span>EMAIL</span><a href="mailto:hello@vertexx3dstudio.com">hello@vertexx3dstudio.com</a></div>
          <div><span>LOCATION</span><p>Ambajogai, Maharashtra, India</p></div>
          <div><span>SOCIAL</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={15} /> INSTAGRAM</a></div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark">V.</span><span className="brand-name">VERTEXX <small>3D STUDIO</small></span></a>
        <span>© {new Date().getFullYear()} VERTEXX 3D STUDIO. ALL RIGHTS RESERVED.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}