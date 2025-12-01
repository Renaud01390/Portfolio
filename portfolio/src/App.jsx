import React, { useState, useEffect } from "react";
import {
  FaHome,
  FaUser,
  FaCode,
  FaFolderOpen,
  FaEnvelope,
  FaTools,
  FaLightbulb,
  FaLaptopCode,
  FaGamepad,
  FaPalette,
  FaServer,
} from "react-icons/fa";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting &&
            setVisible((v) => ({ ...v, [entry.target.id]: true }))
        ),
      { threshold: 0.2 }
    );
    document.querySelectorAll("section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const animate = (id) =>
    `${
      visible[id] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    } transition-all duration-700 ease-out`;

  const navItems = [
    { label: "Accueil", icon: <FaHome /> },
    { label: "À propos", icon: <FaUser /> },
    { label: "Compétences", icon: <FaCode /> },
    { label: "Projets", icon: <FaFolderOpen /> },
    { label: "Contact", icon: <FaEnvelope /> },
  ];

  return (
    <main className="relative overflow-hidden min-h-screen font-sans text-slate-800 bg-gradient-to-br from-sky-50 via-white to-blue-50 border-[8px] border-sky-100 shadow-inner">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-sky-200 rounded-full mix-blend-multiply blur-3xl opacity-40 animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply blur-3xl opacity-40 animate-pulse" />

      <nav className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-lg z-50 border-b border-sky-100">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-5">
          <h1 className="font-extrabold text-xl bg-clip-text text-transparent bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500">
            Renaud Descoursières
          </h1>

          <div className="hidden md:flex gap-6 font-semibold">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={`#${item.label.toLowerCase().replace(" ", "-")}`}
                className="relative group flex items-center gap-2"
              >
                <span className="text-sky-600">{item.icon}</span>
                {item.label}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-sky-400 to-indigo-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8"
          >
            <span
              className={`h-0.5 w-6 bg-slate-700 transition-transform duration-300 ${
                menuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-slate-700 my-1 transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-slate-700 transition-transform duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden flex flex-col items-center bg-white/95 backdrop-blur shadow-md py-4 font-semibold space-y-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={`#${item.label.toLowerCase().replace(" ", "-")}`}
                onClick={() => setMenuOpen(false)}
                className="hover:text-sky-600 flex items-center gap-2"
              >
                <span className="text-sky-600">{item.icon}</span>
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      <section
        id="accueil"
        className={`pt-32 pb-20 flex flex-col items-center text-center ${animate(
          "accueil"
        )}`}
      >
        <img
          src="/RenaudDESCOURSIERES.jpg"
          alt="Renaud Descoursières"
          className="w-40 h-40 md:w-52 md:h-52 rounded-full shadow-xl border-4 border-white/80 object-cover mb-8 transition-transform duration-500 hover:scale-105"
        />

        <h1 className="text-6xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500 mb-6">
          Renaud Descoursières
        </h1>
        <h2 className="text-2xl text-slate-700 mb-8">
          Développeur en reconversion passionné par la création et la
          technologie
        </h2>

        <a
          href="#contact"
          className="px-8 py-3 text-lg font-semibold bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500 text-white rounded-full shadow-lg hover:scale-105 hover:shadow-2xl flex items-center gap-3"
        >
          <FaEnvelope /> Me contacter
        </a>
      </section>

      <section
        id="à-propos"
        className={`py-20 px-6 max-w-4xl mx-auto ${animate("à-propos")}`}
      >
        <h2 className="text-4xl font-bold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500">
          À propos
        </h2>

        <p className="text-lg text-slate-700 mb-4">
          Après plus de dix ans dans la Gendarmerie, j’ai choisi une voie qui me
          passionne : la tech.
        </p>

        <p className="text-lg text-slate-700">
          Aujourd’hui étudiant en MSc à <strong>EPITECH</strong>, j’explore le
          développement web, les architectures logicielles et les projets
          créatifs.
        </p>
      </section>

      <section
        id="compétences"
        className={`py-20 px-6 bg-gradient-to-b from-sky-50 to-sky-100 ${animate(
          "compétences"
        )}`}
      >
        <h2 className="text-4xl font-bold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500">
          Compétences
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              title: "Langages & frameworks",
              icon: <FaLaptopCode className="text-sky-600 text-2xl" />,
              items: [
                "HTML, CSS, JavaScript",
                "React, TailwindCSS",
                "Node.js, Python",
                "Vue.js, Express.js",
                "Java, C",
                "PHP, Symfony",
                "Apache, Nginx",
              ],
            },
            {
              title: "Outils",
              icon: <FaTools className="text-sky-600 text-2xl" />,
              items: [
                "Git, Linux",
                "Docker, CI/CD",
                "APIs REST",
                "SQL",
                "LibGDX",
              ],
            },
            {
              title: "Soft skills",
              icon: <FaLightbulb className="text-sky-600 text-2xl" />,
              items: [
                "Rigueur",
                "Curiosité",
                "Travail d’équipe",
                "Adaptabilité",
                "Créativité",
              ],
            },
          ].map((col) => (
            <div
              key={col.title}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                {col.icon}
                <h3 className="font-semibold text-xl text-sky-700">
                  {col.title}
                </h3>
              </div>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item} className="flex gap-2 items-center">
                    <span className="h-2 w-2 bg-sky-500 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        id="projets"
        className={`py-20 px-6 max-w-5xl mx-auto ${animate("projets")}`}
      >
        <h2 className="text-4xl font-bold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500">
          Projets
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Portfolio personnel",
              desc: "Exploration du design, des animations et de React + Tailwind.",
              icon: <FaPalette />,
            },
            {
              title: "TTMC",
              desc: "Co-création du jeu de société Tu Te Mets Combien ?",
              icon: <FaFolderOpen />,
            },
            {
              title: "Jeux de plateforme 2D : Les bijoux du Louvre",
              desc: "Développement JAVA et LibGDX en équipe de 3",
              icon: <FaGamepad />,
            },
            {
              title: "Job Board Fullstack",
              desc: "Site responsive avec Vue.js, Tailwind, Node, Express et SQL.",
              icon: <FaServer />,
            },
          ].map((p) => (
            <div
              key={p.title}
              className="bg-white p-8 rounded-2xl shadow-lg hover:scale-[1.02] hover:-translate-y-2 transition-all group"
            >
              <div className="text-sky-600 text-4xl mb-4">{p.icon}</div>
              <h3 className="font-semibold text-2xl text-sky-700 mb-4">
                {p.title}
              </h3>
              <p className="text-slate-700">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className={`py-20 px-6 text-center bg-gradient-to-b from-white to-sky-50 ${animate(
          "contact"
        )}`}
      >
        <h2 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500">
          Contact
        </h2>

        <p className="text-lg text-slate-700 mb-8">Contacte-moi 👇</p>

        <div className="flex flex-col items-center gap-4 text-xl">
          <a
            href="mailto:renaud.descoursieres@epitech.eu"
            className="text-blue-600 hover:text-sky-600 flex items-center gap-2"
          >
            <FaEnvelope /> renaud.descoursieres@epitech.eu
          </a>

          <a
            href="https://www.linkedin.com/in/renaud-descoursières-2b28792ab"
            target="_blank"
            className="text-blue-600 hover:text-sky-600 flex items-center gap-2"
          >
            <FaUser /> LinkedIn
          </a>

          <span className="text-blue-600 opacity-50 cursor-not-allowed flex items-center gap-2">
            <FaCode /> GitHub (à venir)
          </span>
        </div>
      </section>

      <footer className="text-center py-8 text-slate-500 text-base border-t border-slate-200">
        © {new Date().getFullYear()} Renaud Descoursières — Design & code by me
      </footer>
    </main>
  );
}
