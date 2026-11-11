import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, Compass, Home,
  Instagram, Layers3, Mail, MapPin, Menu, Phone, ShieldCheck,
  Sparkles, Trees, X
} from "lucide-react";
import SiteHeader from "./site-header";

const projects = [
  { no: "01", title: "The Courtyard Residence", type: "CONTEMPORARY VILLA", location: "Bengaluru, Karnataka", className: "project-one" },
  { no: "02", title: "The Glass House", type: "MODERN RESIDENCE", location: "Whitefield, Bengaluru", className: "project-two" },
  { no: "03", title: "The Horizon Estate", type: "PREMIUM COMMUNITY", location: "North Bengaluru", className: "project-three" },
];

const services = [
  { icon: Home, no: "01", title: "Residential Design", text: "Thoughtfully planned homes that balance timeless architecture, comfort, and the way you live." },
  { icon: Layers3, no: "02", title: "Design & Build", text: "A seamless journey from the first sketch to the final finish, with quality at every step." },
  { icon: Trees, no: "03", title: "Land & Development", text: "Places shaped around their surroundings, with considered spaces and long-term value." },
];

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <section className="hero" id="home">
        <video className="hero-video" autoPlay muted loop playsInline poster="/bluepearl-poster.jpg" preload="metadata">
          <source src="/bluepearl-showreel.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="hero-content page-width">
          <div className="eyebrow light"><span /> BUILT AROUND THE WAY YOU LIVE</div>
          <h1>Creating homes<br />you can <em>believe in.</em></h1>
          <p>Thoughtful architecture. Lasting quality. Spaces that turn your vision of home into a place you belong.</p>
          <div className="hero-actions">
            <a className="button button-red" href="#projects">Explore our work <ArrowUpRight size={16}/></a>
            <a className="button button-outline" href="#about">Discover BluePearl <ArrowRight size={15}/></a>
          </div>
        </div>
        <div className="hero-bottom page-width"><span>01 — 03 / CRAFTING BETTER LIVING</span><a href="#about">SCROLL TO DISCOVER <ChevronDown size={14}/></a><span className="hero-location"><MapPin size={13}/> BENGALURU, INDIA</span></div>
        <div className="hero-side-label">BLUEPEARL GROUP · QUALITY HOMES</div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="page-width intro-grid">
          <div><div className="eyebrow"><span/> WHO WE ARE</div><h2>We don’t just build houses.<br/><em>We shape the feeling of home.</em></h2></div>
          <div className="intro-copy"><p>At BluePearl Group, we believe a home is more than walls and a roof. It is where everyday moments become lasting memories. Our approach brings together considered design, dependable construction, and an uncompromising eye for detail.</p><a className="text-link" href="#approach">Get to know us <ArrowUpRight size={15}/></a></div>
        </div>
        <div className="page-width intro-stats"><div><b>01</b><span>VISION-LED<br/>DESIGN</span></div><div><b>02</b><span>QUALITY-FIRST<br/>EXECUTION</span></div><div><b>03</b><span>PEOPLE-FOCUSED<br/>SPACES</span></div><div className="stats-note">Every detail has a purpose.<br/>Every home has a story.</div></div>
      </section>

      <section className="statement" id="approach">
        <div className="statement-image" />
        <div className="statement-copy"><div className="eyebrow light"><span/> OUR PROMISE</div><h2>Transforming your vision with <em>quality homes.</em></h2><p>From the first conversation to the moment you turn the key, we bring clarity, care, and craftsmanship to every stage of your home-building journey.</p><a className="button button-white" href="#contact">Let’s build together <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="page-width"><div className="section-head"><div><div className="eyebrow"><span/> WHAT WE DO</div><h2>Considered at every stage.</h2></div><p>One vision, thoughtfully brought to life through a connected approach to design, development, and delivery.</p></div>
          <div className="service-grid">{services.map(({icon:Icon,no,title,text})=><article className="service-card" key={no}><div className="service-top"><span>{no}</span><Icon size={22}/></div><h3>{title}</h3><p>{text}</p><a href="#contact" aria-label={`Enquire about ${title}`}><ArrowUpRight size={17}/></a></article>)}</div>
        </div>
      </section>

      <section className="projects section-pad" id="projects">
        <div className="page-width"><div className="section-head"><div><div className="eyebrow light"><span/> SELECTED WORK</div><h2>Spaces with a point of view.</h2></div><p>Architecture that feels grounded, modern, and made to last.</p></div>
          <div className="project-grid">{projects.map(p=><article className={`project-card ${p.className}`} key={p.no}><div className="project-meta"><span>{p.no}</span><span>{p.type}</span></div><div className="project-info"><div><h3>{p.title}</h3><p><MapPin size={12}/>{p.location}</p></div><a href="#contact" aria-label={`Enquire about ${p.title}`}><ArrowUpRight size={18}/></a></div></article>)}</div>
          <div className="project-foot"><span>DESIGN THAT BELONGS. QUALITY THAT ENDURES.</span><a href="#contact">Discuss your project <ArrowRight size={15}/></a></div>
        </div>
      </section>

      <section className="values section-pad">
        <div className="page-width values-grid"><div><div className="eyebrow"><span/> THE BLUEPEARL DIFFERENCE</div><h2>Built on trust.<br/><em>Defined by detail.</em></h2><p className="values-lead">The best homes are never an accident. They are the result of good decisions, honest communication, and care that shows in every detail.</p></div>
          <div className="value-list"><div><ShieldCheck/><span><b>Quality without compromise</b><small>Materials, methods, and workmanship chosen with care.</small></span><Check/></div><div><Compass/><span><b>Clarity from start to finish</b><small>A considered process that keeps you informed and involved.</small></span><Check/></div><div><Sparkles/><span><b>Design with purpose</b><small>Beautiful spaces shaped around real lives and everyday needs.</small></span><Check/></div></div>
        </div>
      </section>

      <section className="contact" id="contact"><div className="contact-bg"/><div className="page-width contact-inner"><div className="eyebrow light"><span/> YOUR NEXT CHAPTER STARTS HERE</div><h2>Let’s create a place<br/>you’ll <em>love coming home to.</em></h2><p>Have a vision in mind? We’d love to hear about it.</p><a className="button button-red" href="mailto:hello@bluepearlgroup.com">Start a conversation <ArrowUpRight size={16}/></a></div></section>

      <footer className="footer"><div className="page-width"><div className="footer-main"><a className="footer-brand" href="#home"><span className="brand-blue">BLUE</span><span>PEARL</span><small>G R O U P</small></a><p>Creating homes you can believe in.<br/>Transforming your vision with quality homes.</p><div className="footer-contact"><a href="mailto:hello@bluepearlgroup.com"><Mail size={15}/> hello@bluepearlgroup.com</a><a href="tel:+910000000000"><Phone size={15}/> +91 00000 00000</a></div><a className="social" href="#contact" aria-label="Instagram"><Instagram size={18}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BluePearl Group. All rights reserved.</span><span>Designed with purpose. Built with care.</span><a href="#home">BACK TO TOP ↑</a></div></div></footer>
    </main>
  );
}
