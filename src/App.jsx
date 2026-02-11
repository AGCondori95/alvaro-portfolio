import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaExternalLinkAlt,
  FaCode,
  FaGraduationCap,
  FaCertificate,
  FaBriefcase,
  FaRocket,
  FaDownload,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaDatabase,
} from "react-icons/fa";
import {SiMongodb, SiTailwindcss, SiExpress} from "react-icons/si";

const profile = {
  name: "Alvaro Condorí",
  role: "Web Developer",
  email: "condorialvaro95@gmail.com",
  github: "https://github.com/ACondori95",
  linkedin: "https://www.linkedin.com/in/condorialvaro/",
  description:
    "Desarrollador Web con experiencia en HTML, CSS, JavaScript, SQL y el MERN Stack. Poseo una gran capacidad para analizar código y liderar proyectos, creando soluciones útiles y significativas.",

  education: {
    school: "BYU-Idaho",
    degree: "Bach. Software Development",
    period: "2022 - 2026",
    details:
      "Desarrollo de software para tareas significativas en diversas plataformas, siguiendo estándares de la industria y el ciclo de vida de software.",
  },

  bootcamps: [
    {
      school: "Coderhouse",
      degree: "Carrera de Desarrollo Full Stack",
      period: "Dic 2024 - Inicio 2026",
      details:
        "Formación intensiva en desarrollo Frontend y Backend, profundizando en arquitecturas escalables y tecnologías del ecosistema JavaScript.",
    },
  ],

  experience: [
    {
      role: "Tech Support Specialist",
      company: "Bitbug",
      period: "2025 - Actualidad",
      desc: "Gestión de tickets y resolución de problemas siguiendo protocolos establecidos, manteniendo profesionalismo y eficiencia.",
    },
    {
      role: "Customer Support Specialist",
      company: "AWPRX Workers Comp",
      period: "2024 - 2025",
      desc: "Gestión de colas de llamadas de alto volumen manteniendo atención al detalle y empatía.",
    },
    {
      role: "Amazon Ops",
      company: "Riftbox Brands",
      period: "2023 - 2024",
      desc: "Mantenimiento de listados y variaciones, optimizando el rendimiento de cuenta al 99% de cumplimiento.",
    },
  ],

  projects: [
    {
      title: "Alcance Studio",
      desc: "Landing page profesional para agencia creativa.",
      link: "https://alcance-studio.vercel.app",
      repo: "https://github.com/AGCondori95/alcance-studio",
      tags: ["React", "Tailwind"],
    },
    {
      title: "Che Tarea",
      desc: "Task Manager eficiente con funcionalidades CRUD.",
      link: "https://che-tarea.vercel.app",
      repo: "https://github.com/AGCondori95/che-tarea",
      tags: ["MERN Stack", "Vite"],
    },
    {
      title: "Ábaco Finance",
      desc: "Aplicación de gestión financiera y presupuestos.",
      link: "https://abaco-finance.vercel.app",
      repo: "https://github.com/AGCondori95/abaco-finance",
      tags: ["React", "Context API"],
    },
  ],
};

const App = () => {
  return (
    <div className='min-h-screen bg-slate-900 text-slate-100 selection:bg-indigo-500/30 font-sans'>
      {/* HERO SECTION */}
      <header className='relative py-24 px-6 overflow-hidden'>
        <div className='max-w-5xl mx-auto text-center relative z-10'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-8 animate-pulse'>
            <span className='w-2 h-2 rounded-full bg-emerald-500'></span>
            DISPONIBLE PARA NUEVOS PROYECTOS
          </div>

          <img
            src='/alvaro.condori.jpg'
            alt={profile.name}
            className='w-32 h-32 rounded-full border-4 border-indigo-500 mx-auto mb-8 shadow-2xl object-cover hover:scale-105 transition-transform duration-300'
          />

          <h1 className='text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400'>
            {profile.name}
          </h1>
          <p className='text-2xl text-indigo-400 font-medium mb-6 uppercase tracking-widest'>
            {profile.role}
          </p>
          <p className='max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed'>
            {profile.description}
          </p>

          <div className='flex flex-wrap justify-center gap-4 mt-10'>
            <a
              href='/alvaro.condori.en.pdf'
              download
              className='flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-full font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95'>
              <FaDownload /> Descargar CV
            </a>

            <div className='flex gap-4'>
              <a
                href={profile.linkedin}
                target='_blank'
                rel='noreferrer'
                className='p-3 bg-slate-800 rounded-full hover:text-indigo-400 hover:scale-110 transition-all'>
                <FaLinkedin size={24} />
              </a>
              <a
                href={profile.github}
                target='_blank'
                rel='noreferrer'
                className='p-3 bg-slate-800 rounded-full hover:text-indigo-400 hover:scale-110 transition-all'>
                <FaGithub size={24} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className='p-3 bg-slate-800 rounded-full hover:text-indigo-400 hover:scale-110 transition-all'>
                <FaEnvelope size={24} />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* SKILLS SECTION */}
      <section className='py-10 px-6 max-w-5xl mx-auto border-y border-slate-800/50'>
        <div className='flex flex-wrap justify-center gap-8 md:gap-12 opacity-50 hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0'>
          <FaHtml5
            size={40}
            title='HTML5'
            className='hover:text-orange-500 transition-colors'
          />
          <FaCss3Alt
            size={40}
            title='CSS3'
            className='hover:text-blue-500 transition-colors'
          />
          <FaJsSquare
            size={40}
            title='JavaScript'
            className='hover:text-yellow-400 transition-colors'
          />
          <FaReact
            size={40}
            title='React'
            className='hover:text-cyan-400 transition-colors'
          />
          <SiTailwindcss
            size={40}
            title='Tailwind CSS'
            className='hover:text-sky-400 transition-colors'
          />
          <FaNodeJs
            size={40}
            title='Node.js'
            className='hover:text-green-500 transition-colors'
          />
          <SiExpress
            size={40}
            title='Express'
            className='hover:text-white transition-colors'
          />
          <SiMongodb
            size={40}
            title='MongoDB'
            className='hover:text-green-600 transition-colors'
          />
          <FaDatabase
            size={40}
            title='SQL'
            className='hover:text-indigo-400 transition-colors'
          />
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className='py-24 px-6 max-w-6xl mx-auto'>
        <div className='flex items-center gap-4 mb-12'>
          <FaCode className='text-indigo-500 text-3xl' />
          <h2 className='text-3xl font-bold'>Proyectos Destacados</h2>
        </div>
        <div className='grid md:grid-cols-3 gap-8'>
          {profile.projects.map((project, i) => (
            <div
              key={i}
              className='group bg-slate-800/40 border border-slate-700 p-8 rounded-2xl hover:border-indigo-500 hover:bg-slate-800/60 transition-all duration-300 shadow-xl flex flex-col'>
              <h3 className='text-xl font-bold mb-3 group-hover:text-indigo-400 transition-colors'>
                {project.title}
              </h3>
              <p className='text-slate-400 mb-6 text-sm leading-relaxed flex-grow'>
                {project.desc}
              </p>

              <div className='flex flex-wrap gap-2 mb-8'>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className='text-[10px] font-bold bg-slate-900 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/20 uppercase tracking-tighter'>
                    {tag}
                  </span>
                ))}
              </div>

              {/* ACCIONES DEL PROYECTO */}
              <div className='flex gap-4'>
                <a
                  href={project.link}
                  target='_blank'
                  rel='noreferrer'
                  className='flex items-center gap-2 text-sm font-bold text-white hover:text-indigo-400 transition-colors'>
                  <FaExternalLinkAlt size={12} /> Demo
                </a>
                <a
                  href={project.repo}
                  target='_blank'
                  rel='noreferrer'
                  className='flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors'>
                  <FaGithub size={14} /> Código
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION SECTION */}
      <section className='py-24 bg-slate-800/20'>
        <div className='max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16'>
          {/* Experiencia */}
          <div>
            <div className='flex items-center gap-4 mb-10'>
              <FaBriefcase className='text-indigo-500 text-2xl' />
              <h2 className='text-2xl font-bold'>Trayectoria Profesional</h2>
            </div>
            <div className='space-y-8 border-l-2 border-slate-700 ml-3 pl-8'>
              {profile.experience.map((exp, i) => (
                <div key={i} className='relative group'>
                  <div className='absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 group-hover:scale-125 transition-transform'></div>
                  <h4 className='text-lg font-bold'>{exp.role}</h4>
                  <p className='text-indigo-400 text-sm mb-2 font-medium uppercase tracking-tighter'>
                    {exp.company} | {exp.period}
                  </p>
                  <p className='text-slate-400 text-sm leading-relaxed'>
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Educación */}
          <div className='space-y-12'>
            <div>
              <div className='flex items-center gap-4 mb-10'>
                <FaGraduationCap className='text-indigo-500 text-2xl' />
                <h2 className='text-2xl font-bold'>Formación y Bootcamps</h2>
              </div>
              <div className='space-y-6'>
                <div className='bg-slate-800/50 p-6 rounded-2xl border border-slate-700'>
                  <h4 className='text-lg font-bold'>
                    {profile.education.school}
                  </h4>
                  <p className='text-indigo-400 text-sm mb-4 font-medium'>
                    {profile.education.degree}
                  </p>
                  <p className='text-slate-400 text-xs italic mb-2'>
                    {profile.education.period}
                  </p>
                  <p className='text-slate-400 text-sm leading-relaxed'>
                    {profile.education.details}
                  </p>
                </div>

                {profile.bootcamps.map((boot, i) => (
                  <div
                    key={i}
                    className='bg-indigo-500/5 p-6 rounded-2xl border border-indigo-500/30 relative overflow-hidden'>
                    <div className='absolute top-0 right-0 bg-indigo-500 text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-widest'>
                      En Curso
                    </div>
                    <div className='flex items-center gap-2 mb-1'>
                      <FaRocket className='text-indigo-400 text-xs' />
                      <h4 className='text-lg font-bold'>{boot.school}</h4>
                    </div>
                    <p className='text-indigo-300 text-sm mb-2 font-medium'>
                      {boot.degree}
                    </p>
                    <p className='text-slate-400 text-xs italic mb-2'>
                      {boot.period}
                    </p>
                    <p className='text-slate-400 text-sm leading-relaxed'>
                      {boot.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificaciones */}
            <div>
              <div className='flex items-center gap-4 mb-6'>
                <FaCertificate className='text-indigo-500 text-2xl' />
                <h2 className='text-2xl font-bold text-slate-200'>
                  Certificaciones Platzi
                </h2>
              </div>
              <div className='grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-slate-400'>
                <p className='hover:text-indigo-300 transition-colors'>
                  • MERN Stack
                </p>
                <p className='hover:text-indigo-300 transition-colors'>
                  • React.js & Redux
                </p>
                <p className='hover:text-indigo-300 transition-colors'>
                  • CSS Architecture
                </p>
                <p className='hover:text-indigo-300 transition-colors'>
                  • Mobile-First Layouts
                </p>
                <p className='hover:text-indigo-300 transition-colors'>
                  • Sass Fundamentals
                </p>
                <p className='hover:text-indigo-300 transition-colors'>
                  • Front-End Dev
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA SECTION */}
      <section className='py-24 px-6 text-center'>
        <div className='max-w-4xl mx-auto bg-gradient-to-b from-slate-800 to-slate-900 p-16 rounded-3xl border border-slate-700 shadow-2xl relative overflow-hidden'>
          <div className='absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent'></div>
          <h2 className='text-4xl font-bold mb-6'>¿Trabajamos juntos?</h2>
          <p className='text-slate-400 text-lg mb-10 max-w-xl mx-auto'>
            Actualmente estoy buscando nuevas oportunidades para contribuir con
            mi stack técnico y seguir aprendiendo.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className='text-2xl font-bold text-indigo-400 hover:text-indigo-300 transition-all border-b-2 border-indigo-500/30 hover:border-indigo-400 pb-1'>
            {profile.email}
          </a>
        </div>
      </section>

      <footer className='py-12 border-t border-slate-800 text-center text-slate-500 text-[10px] tracking-[0.2em] uppercase'>
        © {new Date().getFullYear()} {profile.name} // React & Tailwind CSS
      </footer>
    </div>
  );
};

export default App;
