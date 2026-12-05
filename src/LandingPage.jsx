import { useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, ClipboardList,
  Code2, FileText, GitBranch, Github, Menu, Play, ShieldCheck,
  Sparkles, Users, X,
} from 'lucide-react';
import CONFIG from './config';
import logoLobo from './assets/logo-lobo.svg';
import fotoAngel from './assets/angel-natural.png';
import fotoJorge from './assets/jorge.png';
import fotoGustavo from './assets/gustavo-natural.png';
import srsDocumento from './assets/SRS_ClubsUNID.pdf';

const team = [
  {
    name: 'Ángel Pecero',
    fullName: 'Ángel Antonio Pecero Martínez',
    position: 'Fundador y líder de Clubs UNID',
    roles: ['Project Lead', 'Product Owner', 'Tech Lead', 'Full Stack Developer'],
    summary: 'Define la visión del producto, recoge necesidades, guía la arquitectura y desarrolla funcionalidades clave.',
    detail: 'Comunicación con beneficiarios y la universidad · decisiones técnicas · revisión del desarrollo',
    image: fotoAngel,
    className: 'angel',
    number: '01',
  },
  {
    name: 'Jorge Martínez',
    fullName: 'Jorge Martínez',
    position: 'Coordinación operativa',
    roles: ['Scrum Master', 'Full Stack Developer', 'Coordinador operativo'],
    summary: 'Organiza los sprints, facilita acuerdos, da seguimiento a las tareas y ayuda a resolver impedimentos.',
    detail: 'Documentación del equipo · desarrollo asignado · pruebas y correcciones',
    image: fotoJorge,
    className: 'jorge',
    number: '02',
  },
  {
    name: 'Gustavo Gallegos',
    fullName: 'Gustavo Gallegos',
    position: 'Responsable de calidad',
    roles: ['QA Lead', 'Software Tester', 'Full Stack Developer'],
    summary: 'Diseña y ejecuta pruebas, registra defectos y verifica que las correcciones funcionen.',
    detail: 'Control de calidad · pruebas de regresión · desarrollo asignado',
    image: fotoGustavo,
    className: 'gustavo',
    number: '03',
  },
];

const steps = [
  { number: '01', icon: ClipboardList, title: 'Entendemos', text: 'Escuchamos la necesidad, definimos requisitos y priorizamos el trabajo.' },
  { number: '02', icon: GitBranch, title: 'Organizamos', text: 'Dividimos el trabajo en ciclos cortos con objetivos y responsables claros.' },
  { number: '03', icon: Code2, title: 'Construimos', text: 'Desarrollamos en equipo y usamos agentes de IA como apoyo en tareas concretas.' },
  { number: '04', icon: ShieldCheck, title: 'Comprobamos', text: 'Revisamos resultados, probamos los flujos y corregimos antes de entregar.' },
];

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="container nav-shell">
        <a className="brand" href="#inicio" onClick={close} aria-label="Clubs UNID, ir al inicio">
          <span className="brand-mark"><img src={logoLobo} alt="" /></span>
          <span>Clubs UNID</span>
        </a>
        <nav className={'nav-links ' + (open ? 'open' : '')} aria-label="Navegación principal">
          <a href="#proyecto" onClick={close}>El proyecto</a>
          <a href="#metodo" onClick={close}>Cómo trabajamos</a>
          <a href="#equipo" onClick={close}>El equipo</a>
          <a href="#recursos" onClick={close}>Recursos</a>
          <a className="nav-action" href={CONFIG.SPA} target="_blank" rel="noopener noreferrer" onClick={close}>Ver plataforma <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}

function HeroPreview() {
  return (
    <div className="hero-visual" aria-label="Vista conceptual del recorrido de Clubs UNID">
      <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
      <div className="preview-window">
        <div className="preview-topbar"><span className="preview-dots"><i /><i /><i /></span><span>clubs unid / experiencia</span><ArrowUpRight size={14} /></div>
        <div className="preview-content">
          <div className="preview-side"><span className="preview-side-mark"><img src={logoLobo} alt="" /></span><span className="preview-side-line active" /><span className="preview-side-line" /><span className="preview-side-line short" /><span className="preview-side-bottom" /></div>
          <div className="preview-main">
            <span className="preview-mini-label">TU SIGUIENTE EXPERIENCIA EMPIEZA AQUÍ</span>
            <strong>Encuentra tu<br /><em>lugar.</em></strong>
            <div className="preview-search"><span>Explora los clubes disponibles</span><ArrowRight size={14} /></div>
            <div className="preview-cards">
              <div className="preview-card preview-card-a"><span>01 / DESCUBRE</span><i /><b>Explora</b></div>
              <div className="preview-card preview-card-b"><span>02 / CONECTA</span><i /><b>Participa</b></div>
              <div className="preview-card preview-card-c"><span>03 / CRECE</span><i /><b>Desarrolla</b></div>
            </div>
          </div>
        </div>
      </div>
      <div className="floating-label"><span className="floating-pulse" /> HECHO PARA LA COMUNIDAD UNID</div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, text, dark = false }) {
  return (
    <div className={'section-heading ' + (dark ? 'heading-dark' : '')}>
      <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="page-shell" id="inicio">
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <Header />
      <main id="contenido">
        <section className="hero-section">
          <div className="hero-grid container">
            <div className="hero-copy">
              <span className="hero-kicker"><span className="live-dot" /> INICIATIVA ESTUDIANTIL · UNID CAMPECHE</span>
              <h1>Los clubes<br />también crean<br /><span>comunidad.</span></h1>
              <p>Clubs UNID conecta a estudiantes con clubes y actividades para descubrir experiencias, participar y hacer comunidad fuera del aula.</p>
              <div className="hero-actions">
                <a className="button button-primary" href={CONFIG.SPA} target="_blank" rel="noopener noreferrer">Explorar la plataforma <ArrowUpRight size={18} /></a>
                <a className="button button-text" href="#proyecto">Conocer el proyecto <ArrowDown size={17} /></a>
              </div>
              <div className="hero-footnote"><span>Diseñado para estudiantes, líderes de clubes y gestión institucional.</span><a href={CONFIG.REPOSITORIO} target="_blank" rel="noopener noreferrer"><Github size={15} /> Ver código</a></div>
            </div>
            <HeroPreview />
          </div>
          <div className="hero-bottom container"><span>01 / EL PROYECTO</span><span>DESLIZA PARA EXPLORAR <ArrowDown size={15} /></span></div>
        </section>

        <section className="intro-section" id="proyecto">
          <div className="container intro-layout">
            <div className="intro-left">
              <SectionHeading eyebrow="UNA PLATAFORMA, MÁS CONEXIONES" title={<>De encontrar un club<br />a formar parte de él.</>} />
              <p className="intro-description">Clubs UNID es una plataforma web para explorar clubes y actividades, recibir postulaciones y acompañar el proceso de selección. También ofrece herramientas para la gestión de clubes y la consulta institucional.</p>
              <a className="inline-link" href={CONFIG.SPA} target="_blank" rel="noopener noreferrer">Abrir Clubs UNID <ArrowUpRight size={17} /></a>
            </div>
            <div className="journey-card">
              <div className="journey-top"><span>EL RECORRIDO</span><span>01 — 04</span></div>
              <div className="journey-row"><span className="journey-icon"><Users size={21} /></span><div><b>Descubre</b><small>Explora clubes, actividades y horarios.</small></div><span>01</span></div>
              <div className="journey-row"><span className="journey-icon"><ClipboardList size={21} /></span><div><b>Postúlate</b><small>Envía tu interés desde un solo lugar.</small></div><span>02</span></div>
              <div className="journey-row"><span className="journey-icon"><CalendarDays size={21} /></span><div><b>Participa</b><small>Sigue convocatorias y oportunidades de ingreso.</small></div><span>03</span></div>
              <div className="journey-row"><span className="journey-icon"><Sparkles size={21} /></span><div><b>Crece en comunidad</b><small>Conecta con las actividades de tu club.</small></div><span>04</span></div>
              <div className="journey-end"><span>✳</span><span>Un espacio para llevar la vida de los clubes más lejos.</span></div>
            </div>
          </div>
        </section>

        <section className="method-section" id="metodo">
          <div className="container">
            <div className="method-head">
              <SectionHeading dark eyebrow="NUESTRA FORMA DE TRABAJAR" title={<>Personas al frente.<br /><span>IA como apoyo.</span></>} text="Combinamos responsabilidades claras, ciclos de trabajo inspirados en Scrum y agentes de IA para convertir necesidades en avances revisables." />
              <div className="method-note"><span><Sparkles size={22} /></span><p>La dirección, las decisiones y la revisión final siempre están en manos del equipo.</p></div>
            </div>
            <div className="steps-grid">
              {steps.map(({ number, icon: Icon, title, text }) => <article className="step-card" key={number}><div className="step-card-top"><span>{number} / 04</span><Icon size={23} strokeWidth={1.7} /></div><h3>{title}</h3><p>{text}</p></article>)}
            </div>
            <div className="scrum-band">
              <div><span className="scrum-label">SCRUM EN LA PRÁCTICA</span><strong>Avanzar, mostrar, aprender.</strong></div>
              <p>Priorizamos un backlog, definimos objetivos por sprint y revisamos cada incremento para decidir los siguientes ajustes.</p>
              <div className="scrum-tags"><span>Backlog</span><span>Sprint</span><span>Revisión</span><span>Mejora</span></div>
            </div>
            <div className="agents-panel">
              <div className="agents-intro"><span className="eyebrow"><span className="eyebrow-line" />TRABAJO CON AGENTES</span><h3>Así integramos la IA<br />al desarrollo.</h3></div>
              <div className="agents-flow">
                <div><span className="flow-number">01</span><strong>El equipo plantea</strong><p>Definimos el problema, los criterios y el resultado esperado.</p></div>
                <span className="flow-arrow"><ArrowRight size={18} /></span>
                <div><span className="flow-number">02</span><strong>Los agentes apoyan</strong><p>Ayudan a investigar, proponer, desarrollar o documentar tareas.</p></div>
                <span className="flow-arrow"><ArrowRight size={18} /></span>
                <div><span className="flow-number">03</span><strong>Las personas verifican</strong><p>Revisamos, probamos y decidimos qué se incorpora.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="team-section" id="equipo">
          <div className="container">
            <div className="team-head"><SectionHeading eyebrow="QUIÉNES ESTÁN DETRÁS" title={<>Un equipo. Tres formas<br />de impulsar el proyecto.</>} text="Roles complementarios para dirigir, construir y cuidar la calidad de Clubs UNID." /><span className="team-count">EL EQUIPO <b>03</b></span></div>
            <div className="team-grid">
              {team.map((member) => <article className={'team-card ' + member.className} key={member.name}>
                <div className="team-card-top"><span>INTEGRANTE / {member.number}</span><span className="team-card-plus">✳</span></div>
                <div className="member-avatar" onContextMenu={(event) => event.preventDefault()}>{member.image ? <img src={member.image} alt={'Fotografía de ' + member.fullName} loading="lazy" decoding="async" draggable={false} onDragStart={(event) => event.preventDefault()} /> : <span aria-hidden="true">{member.initials}</span>}</div>
                <h3>{member.name}</h3><p className="member-position">{member.position}</p><p className="member-summary">{member.summary}</p>
                <div className="role-tags">{member.roles.map((role) => <span key={role}>{role}</span>)}</div>
                <div className="member-detail"><Check size={15} /><span>{member.detail}</span></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="resources-section" id="recursos">
          <div className="container resources-layout">
            <div className="resources-copy"><SectionHeading dark eyebrow="CONOCE MÁS" title={<>El proyecto,<br /><span>de cerca.</span></>} text="Aquí tendrá su lugar el video del beneficiario. También puedes consultar el documento de requisitos y el código del proyecto." /><a className="inline-link light" href={srsDocumento} target="_blank" rel="noopener noreferrer">Consultar el SRS <ArrowUpRight size={17} /></a><a className="inline-link light repo-link" href={CONFIG.REPOSITORIO} target="_blank" rel="noopener noreferrer">Ver repositorio <Github size={17} /></a></div>
            <div className="resources-stack">
              <div className="video-card">
                <div className="video-heading"><span><span className="small-dot" /> VIDEO DEL BENEFICIARIO</span><span>01 / 02</span></div>
                <div className="video-frame video-placeholder"><Play size={30} strokeWidth={1.5} /><span>Espacio reservado para el video</span></div>
                <div className="video-caption"><span>Video del beneficiario · pendiente de incorporar</span></div>
              </div>
              <a className="document-card" href={srsDocumento} target="_blank" rel="noopener noreferrer"><span className="document-icon"><FileText size={26} /></span><span className="document-text"><small>02 / 02 · DOCUMENTACIÓN · V0.9.2</small><strong>Especificación de requisitos (SRS)</strong><span>Versión disponible de julio de 2026; pendiente de actualizar.</span></span><ArrowUpRight className="document-arrow" size={22} /></a>
            </div>
          </div>
        </section>
        <section className="closing-section"><div className="container closing-inner"><div><span className="eyebrow"><span className="eyebrow-line" />EL SIGUIENTE PASO</span><h2>Descubre lo que<br /><em>podemos construir juntos.</em></h2></div><a className="button button-dark" href={CONFIG.SPA} target="_blank" rel="noopener noreferrer">Ir a Clubs UNID <ArrowUpRight size={18} /></a></div></section>
      </main>
      <footer className="site-footer"><div className="container footer-inner"><a className="brand footer-brand" href="#inicio"><span className="brand-mark"><img src={logoLobo} alt="" /></span><span>Clubs UNID</span></a><p>Un proyecto para la comunidad de UNID Campeche.</p><div className="footer-links"><a href="#equipo">Equipo</a><a href="#recursos">Recursos</a><a href={CONFIG.SPA} target="_blank" rel="noopener noreferrer">Plataforma <ArrowUpRight size={13} /></a></div><small>© {CONFIG.ANIO} Clubs UNID</small></div></footer>
    </div>
  );
}
