import React, { useRef, useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import logo from './Code.gif';
import marco from './Marco-Pica (1).jpg';
import Re from './Re.JPG';
import m from './mario.PNG'
import s from './stay (2).png';
import u from './u.png';
import t from './michi.PNG';
import ia from './orbe.gif';
import './App.css';
import html from './html.png';
import css from './css.png';
import react from './react.png';
import js from './js.png';
import java from './java.png';
import python from './pyhton.png';
import spring from './spring.png';
import node from './node.png';
import sql from './sql.png';
import github from './github.png';
import link from './link.png';
import lo from './logito.png';
import me from './meto.JPG';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import AOS from 'aos';
import 'aos/dist/aos.css';

const techs = [
  { src: html, alt: 'HTML' },
  { src: css, alt: 'CSS' },
  { src: react, alt: 'React' },
  { src: js, alt: 'JavaScript' },
  { src: java, alt: 'Java' },
  { src: python, alt: 'Python' },
  { src: spring, alt: 'Spring' },
  { src: node, alt: 'Node.js' },
  { src: sql, alt: 'SQL' },
];

const sections = ['quien', 'habi', 'es', 'tec', 'sitios', 'social', 'contacto'];

/* ============ TEXTOS / TEXTS ============ */
const texts = {
  es: {
    // menú
    navInicio: 'Inicio',
    navQuien: '¿Quién Soy?',
    navHabilidades: 'Habilidades',
    navEstudio: 'Estudio',
    navTecnologias: 'Lenguajes y Tecnología',
    navProyectos: 'Proyectos',
    navSocial: 'Encuentrame En',
    langBtn: 'EN',
    langTitle: 'Switch to English',

    // hero
    saludo: 'Hola, Soy Marco Antonio Rhenals Agresoth',
    rol: 'Ingeniero de Sistemas, especialista en Desarrollo Web',
    verProyectos: 'Ver proyectos',
    contactame: 'Contáctame',

    // quién soy
    quienTitulo: '¿Quién Soy?',
    quienTexto:
      'Soy desarrollador Web Junior, con enfoque en Front-End y conocimientos en React, JavaScript, HTML, CSS y Bootstrap. También cuento con conocimientos complementarios en Back-End con Java y Spring Boot, además de SQL y Power BI. Me caracterizo por el autoaprendizaje, el trabajo en equipo y el interés por seguir mejorando mis habilidades en desarrollo web, UX y buenas prácticas de programación.',
    cvTitle: 'Descargar hoja de vida',

    // habilidades
    habTitulo: 'Habilidades',
    hab1: 'Trabajo en equipo',
    hab2: 'Resolución de problemas',
    hab3: 'Diseño web responsivo',

    // estudios
    estTitulo: 'Estudios',
    est1: 'Sistemas, Ingenieria de Sistemas - Tecnológico Comfenalco, Cartagena de Indias',
    est2: 'Sistemas, Tecnología en Desarrollo de Software - Tecnológico Comfenalco, Cartagena de Indias',

    // tecnologías
    tecTitulo: 'Lenguajes y Tecnologías',

    // proyectos
    proyTitulo: 'Mis Proyectos',
    p1Nombre: 'Maquina Expendedora',
    p1Desc:
      'Máquina Expendedora (AFD + Expresiones Regulares): Simulación interactiva basada en un autómata finito determinista, con validación por regex, gestión de productos y UI dinámica.',
    p2Nombre: 'Calculadora Operativa Metodos Numericos',
    p2Desc:
      'Calculadora interactiva en línea que permite realizar operaciones de metodos numericos con graficas con interfaz amigable y dinámica.',
    p2Tag: 'Gráficas',
    p3Nombre: 'Expresiones Regulares',
    p3Desc:
      'Proyecto educativo para aprender y probar expresiones regulares, con ejemplos interactivos y validación de patrones.',
    p4Nombre: 'Super Mario Juego',
    p4Desc:
      'Juego estilo plataformas inspirado en Super Mario, desarrollado con JavaScript, con movimiento, obstáculos y niveles.',
    p5Nombre: 'Tamagochi',
    p5Desc:
      'Mascota virtual interactiva que puedes alimentar, cuidar y ver evolucionar, creada con HTML, CSS y JavaScript.',
    // TODO: ajusta nombre y descripción de este proyecto
    p6Nombre: 'STAY',
    p6Desc:
      'STAY es una plataforma web enfocada en la prevención de la deserción estudiantil, que permite identificar factores de riesgo académicos, socioeconómicos, psicológicos y familiares, visualizar indicadores y facilitar el seguimiento de estudiantes por parte de Bienestar Institucional.',

    p7Nombre: 'UroSalud',
    p7Desc:
      'UroSalud es una plataforma web de gestión médica que permite administrar información de pacientes, organizar procesos y facilitar el acceso a los servicios de salud mediante una interfaz intuitiva y adaptable a diferentes dispositivos.',

    p8Nombre: 'Jarvis',
    p8Desc:
        'Es un asistente inteligente personal que permite interactuar mediante voz o texto, organizar tareas, gestionar citas y consultar información. Cuenta con una interfaz conversacional y funciones de productividad.',

    // redes
    socialTitulo: 'Puedes Encontrarme en',

    // contacto
    formTitulo: 'Puedes Contactarme',
    formEmail: 'Correo Electrónico',
    formEmailPh: 'ejemplo@correo.com',
    formMotivo: 'Motivo',
    formMotivoPh: 'Escribe tu mensaje aquí...',
    formEnviar: 'Enviar',
    okMsg: '✅ Mensaje enviado correctamente',
    errMsg: '❌ Error al enviar: ',

    // footer
    creado: 'Creado por MR',
    arriba: 'Volver arriba',
  },

  en: {
    // menu
    navInicio: 'Home',
    navQuien: 'About Me',
    navHabilidades: 'Skills',
    navEstudio: 'Education',
    navTecnologias: 'Languages & Technologies',
    navProyectos: 'Projects',
    navSocial: 'Find Me On',
    langBtn: 'ES',
    langTitle: 'Cambiar a español',

    // hero
    saludo: "Hi, I'm Marco Antonio Rhenals Agresoth",
    rol: 'Systems Engineer, Web Development specialist',
    verProyectos: 'View projects',
    contactame: 'Contact me',

    // about
    quienTitulo: 'About Me',
    quienTexto:
      "I'm a Junior Web Developer focused on Front-End, with knowledge of React, JavaScript, HTML, CSS and Bootstrap. I also have complementary Back-End skills with Java and Spring Boot, as well as SQL and Power BI. I'm a self-taught learner who enjoys teamwork and keeps improving my skills in web development, UX and good programming practices.",
    cvTitle: 'Download resume',

    // skills
    habTitulo: 'Skills',
    hab1: 'Teamwork',
    hab2: 'Problem solving',
    hab3: 'Responsive web design',

    // education
    estTitulo: 'Education',
    est1: 'Systems Engineering - Tecnológico Comfenalco, Cartagena de Indias',
    est2: 'Software Development Technology - Tecnológico Comfenalco, Cartagena de Indias',

    // technologies
    tecTitulo: 'Languages & Technologies',

    // projects
    proyTitulo: 'My Projects',
    p1Nombre: 'Vending Machine',
    p1Desc:
      'Vending Machine (DFA + Regular Expressions): Interactive simulation based on a deterministic finite automaton, with regex validation, product management and a dynamic UI.',
    p2Nombre: 'Numerical Methods Calculator',
    p2Desc:
      'Interactive online calculator that performs numerical methods operations with graphs, featuring a friendly and dynamic interface.',
    p2Tag: 'Charts',
    p3Nombre: 'Regular Expressions',
    p3Desc:
      'Educational project to learn and test regular expressions, with interactive examples and pattern validation.',
    p4Nombre: 'Super Mario Game',
    p4Desc:
      'Platformer-style game inspired by Super Mario, built with JavaScript, featuring movement, obstacles and levels.',
    p5Nombre: 'Tamagotchi',
    p5Desc:
      'Interactive virtual pet that you can feed, take care of and watch evolve, built with HTML, CSS and JavaScript.',
  
    p6Nombre: 'STAY',
    p6Desc:
      'STAY is a web platform focused on preventing student dropout by identifying academic, socioeconomic, psychological, and family risk factors. It allows users to visualize indicators and track students progress through the Student Welfare Department.',
   
    p7Nombre: 'UroSalud',
    p7Desc:
      'UroSalud is a web-based medical management platform designed to manage patient information, organize healthcare processes, and provide easy access to medical services through a responsive and user-friendly interface.',
    p8Nombre: 'Jarvis',
    p8Desc:
     'An intelligent personal assistant that allows users to interact through voice or text, organize tasks, manage appointments, and access information. It features a conversational interface and productivity tools.',
    // social
    socialTitulo: 'You Can Find Me On',

    // contact
    formTitulo: 'Contact Me',
    formEmail: 'Email',
    formEmailPh: 'example@email.com',
    formMotivo: 'Message',
    formMotivoPh: 'Write your message here...',
    formEnviar: 'Send',
    okMsg: '✅ Message sent successfully',
    errMsg: '❌ Error sending message: ',

    // footer
    creado: 'Created by MR',
    arriba: 'Back to top',
  },
};

function App() {
  const form = useRef();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [active, setActive] = useState('');

  // idioma: se recuerda la última elección
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) {}
    return 'es';
  });
  const tr = texts[lang];

  useEffect(() => {
    try { localStorage.setItem('lang', lang); } catch (e) {}
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // barra de progreso + botón "volver arriba"
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (h.scrollTop / total) * 100 : 0);
      setShowTop(h.scrollTop > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // link activo en el menú según la sección visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      'service_hpccec7',
      'template_246f8nb',
      form.current,
      'kXwi8L90UiJgpY-Gf'
    ).then(() => {
      alert(tr.okMsg);
      form.current.reset();
    }, (error) => {
      alert(tr.errMsg + error.text);
    });
  };

  const cls = (id) => (active === id ? 'active' : '');

  return (
    <div className="App">
      <div className="progress" style={{ width: progress + '%' }} />

      {/* HEADER */}
      <header>
        <nav className="menu">
          <ul>
            <li>
              <a href="#" onClick={(e) => { e.preventDefault(); window.location.reload(); }}>
                {tr.navInicio}
              </a>
            </li>
            <li><a href="#quien" className={cls('quien')}>{tr.navQuien}</a></li>
            <li><a href="#habi" className={cls('habi')}>{tr.navHabilidades}</a></li>
            <li><a href="#es" className={cls('es')}>{tr.navEstudio}</a></li>
            <li><a href="#tec" className={cls('tec')}>{tr.navTecnologias}</a></li>
            <li><a href="#sitios" className={cls('sitios')}>{tr.navProyectos}</a></li>
            <li><a href="#social" className={cls('social')}>{tr.navSocial}</a></li>
            <li>
              <a
                href="#"
                title={tr.langTitle}
                onClick={(e) => { e.preventDefault(); setLang(lang === 'es' ? 'en' : 'es'); }}
              >
                🌐 {tr.langBtn}
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* HEADER PRINCIPAL */}
      <section className="App-header" data-aos="fade-up">
        <img src={logo} className="App-logo" alt="logo" />
        <span className="blob b1" />
        <span className="blob b2" />
        <h1 className="typing">{tr.saludo}</h1>
        <h2 className="typing delay">
          {tr.rol}
        </h2>
        <div className="hero-btns">
          <a href="#sitios" className="btn primary">{tr.verProyectos}</a>
          <a href="#contacto" className="btn ghost">{tr.contactame}</a>
        </div>
        <span className="scroll-down" />
      </section>

      {/* SECCIÓN QUIÉN SOY */}
      <div className="Card" id="quien" data-aos="fade-right">
        <h3>{tr.quienTitulo}</h3>
        <h4>
          {tr.quienTexto}
        </h4>
        <a href="/HOJA DE VIDA-MARCO RHENALS.pdf" download title={tr.cvTitle}>
          <img src={marco} className="Marco-logo" alt="Marco Rhenals" />
        </a>
      </div>

      {/* HABILIDADES */}
      <div className="Card1" id="habi" data-aos="fade-left">
        <h5>{tr.habTitulo}</h5>
        <div className="skills-container">
          <div className="skill-card"><span className="ico">🤝</span>{tr.hab1}</div>
          <div className="skill-card"><span className="ico">🧩</span>{tr.hab2}</div>
          <div className="skill-card"><span className="ico">📱</span>{tr.hab3}</div>
        </div>
      </div>

      {/* ESTUDIOS */}
      <div className="Card-Estudio" id="es" data-aos="fade-up">
        <div className="form-title1">{tr.estTitulo}</div>

        <div className="estu-card">
          <FontAwesomeIcon icon={faGraduationCap} className="icono-estudio" />
          {tr.est1} <span className="fecha">2025-2026</span>
        </div>

        <div className="estu-card">
          <FontAwesomeIcon icon={faGraduationCap} className="icono-estudio" />
          {tr.est2} <span className="fecha">2022-2024</span>
        </div>
      </div>

      {/* LENGUAJES Y TECNOLOGÍAS */}
      <div className="Card2" id="tec" data-aos="fade-right">
        <h6>{tr.tecTitulo}</h6>
        <div className="marquee">
          <div className="scroll">
            {[...techs, ...techs].map((tc, i) => (
              <img key={i} src={tc.src} className="l" alt={tc.alt} />
            ))}
          </div>
        </div>
      </div>

      {/* PROYECTOS */}
      <div className="Card3" id="sitios" data-aos="fade-left">
        <div className="Nombregene">
          {tr.proyTitulo}
        </div>
        <div className="cards-container">
          <section className="Card5">
            <div className="Maquina">
              {tr.p1Nombre}
            </div>
            <a href="https://maquina-expendedora-html.netlify.app" target="_blank" rel="noopener noreferrer">
              <img src={lo} alt={tr.p1Nombre} className="n" />
            </a>
            <div className="descripcion">
              {tr.p1Desc}
            </div>
            <div className="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
          </section>

          <section className="Card5">
            <div className="Maquina">
              {tr.p2Nombre}
            </div>
            <a href="https://calculadorahoot.netlify.app" target="_blank" rel="noopener noreferrer">
              <img src={me} alt={tr.p2Nombre} className="n" />
            </a>
            <div className="descripcion2">
              {tr.p2Desc}
            </div>
            <div className="tags"><span>JavaScript</span><span>{tr.p2Tag}</span></div>
          </section>

          <section className="Card5">
            <div className="Maquina">
              {tr.p3Nombre}
            </div>
            <a href="https://expressions-site.netlify.app" target="_blank" rel="noopener noreferrer">
              <img src={Re} alt={tr.p3Nombre} className="n" />
            </a>
            <div className="descripcion3">
              {tr.p3Desc}
            </div>
            <div className="tags"><span>HTML</span><span>css</span><span>JavaScript</span></div>
          </section>

          <section className="Card5">
            <div className="Maquina">
              {tr.p4Nombre}
            </div>
            <a href="https://marco46777.github.io/Mario-Game/" target="_blank" rel="noopener noreferrer">
              <img src={m} alt={tr.p4Nombre} className="n" />
            </a>
            <div className="descripcion3">
              {tr.p4Desc}
            </div>
            <div className="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
          </section>

          <section className="Card5">
            <div className="Maquina">
              {tr.p5Nombre}
            </div>
            <a href="https://marco46777.github.io/Tamago/" target="_blank" rel="noopener noreferrer">
              <img src={t} alt={tr.p5Nombre} className="n" />
            </a>
            <div className="descripcion3">
              {tr.p5Desc}
            </div>
            <div className="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
          </section>

          <section className="Card5">
            <div className="Maquina">
              {tr.p6Nombre}
            </div>
            {}
            <a href="https://marco46777.github.io/STAY/" target="_blank" rel="noopener noreferrer">
              <img src={s} alt={tr.p6Nombre} className="n" />
            </a>
            <div className="descripcion3">
              {tr.p6Desc}
            </div>
            <div className="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
          </section>

          <section className="Card5">
            <div className="Maquina">
              {tr.p7Nombre}
            </div>
            {}
            <a href="https://marco46777.github.io/Urosalud/" target="_blank" rel="noopener noreferrer">
              <img src={u} alt={tr.p7Nombre} className="n" />
            </a>
            <div className="descripcion3">
              {tr.p8Desc}
            </div>
            <div className="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
          </section>
  
           <section className="Card5">
            <div className="Maquina">
              {tr.p8Nombre}
            </div>
            {}
            <a href="https://jarvis1-lime.vercel.app/" target="_blank" rel="noopener noreferrer">
              <img src={ia} alt={tr.p8Nombre} className="n" />
            </a>
            <div className="descripcion3">
              {tr.p8Desc}
            </div>
            <div className="tags"><span>React</span><span>Vite</span><span>HTML</span><span>CSS</span><span>JavaScript</span><span>Gemini AI</span></div>
          </section>
        </div>

   </div>
      {/* REDES SOCIALES */}
      <div className="Cardes" id="social" data-aos="fade-left">
        <div className="hi">
          {tr.socialTitulo}
        </div>
        <div className="sitio-containercard">
          <a href="https://github.com/marco46777" target="_blank" rel="noopener noreferrer">
            <img src={github} className="sitio-card" alt="GitHub" />
          </a>
          <a href="https://www.linkedin.com/in/marco-antonio-920227286/" target="_blank" rel="noopener noreferrer">
            <img src={link} className="sitio-card" alt="LinkedIn" />
          </a>
        </div>
      </div>

      {/* FORMULARIO DE CONTACTO */}
      <div className="Card4" id="contacto" data-aos="fade-up">
        <div className="Card-Especial">
          <form ref={form} onSubmit={sendEmail}>
            <div className="form-title">{tr.formTitulo}</div>
            <label htmlFor="email">{tr.formEmail}</label>
            <input type="email" id="email" name="user_email" placeholder={tr.formEmailPh} required />
            <label htmlFor="mensaje">{tr.formMotivo}</label>
            <textarea id="mensaje" name="message" rows="5" placeholder={tr.formMotivoPh} required></textarea>
            <button type="submit" id="enviar">{tr.formEnviar}</button>
          </form>
        </div>
      </div>

      <footer>
        <span className="firma">{tr.creado}</span>
        <span>© {new Date().getFullYear()} Marco Antonio Rhenals Agresoth</span>
      </footer>

      <button
        className={'top-btn' + (showTop ? ' show' : '')}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={tr.arriba}
      >
        ↑
      </button>
    </div>
  );
}

export default App;