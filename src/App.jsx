import { content } from "./content.js";

const languages = [
  { code: "nl", label: "NL", name: "Nederlands", href: "/" },
  { code: "en", label: "EN", name: "English", href: "/en/" },
];

export default function App({ lang = "nl" }) {
  const t = content[lang];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row gap-2 justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight">Godwin Acheampong</h1>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6 text-sm sm:text-base">
            <nav className="flex gap-4 sm:gap-6">
              <a href="#about" className="hover:text-blue-600">{t.navAbout}</a>
              <a href="#experience" className="hover:text-blue-600">{t.navExperience}</a>
              <a href="#education" className="hover:text-blue-600">{t.navEducation}</a>
              <a href="#contact" className="hover:text-blue-600">{t.navContact}</a>
            </nav>
            <nav aria-label={t.languageLabel} className="flex rounded-full border border-gray-300 overflow-hidden text-sm font-medium">
              {languages.map((l) => (
                <a
                  key={l.code}
                  href={l.href}
                  lang={l.code}
                  hrefLang={l.code}
                  aria-label={l.name}
                  aria-current={l.code === lang ? "page" : undefined}
                  className={l.code === lang ? "px-3 py-1 bg-blue-600 text-white" : "px-3 py-1 hover:bg-gray-100"}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24">
        <div className="max-w-4xl mx-auto text-center px-6">
          <img
            src="/profile.jpeg"
            alt="Godwin Acheampong"
            className="w-40 h-40 mx-auto mb-6 rounded-full shadow-lg border-4 border-white object-cover"
          />
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Godwin Acheampong</h2>
          <p className="text-xl md:text-2xl font-semibold mb-3">{t.role}</p>
          <ul className="flex flex-wrap justify-center gap-2 mb-5 text-sm md:text-base">
            {t.facts.map((fact) => (
              <li key={fact} className="bg-white/15 rounded-full px-4 py-1">{fact}</li>
            ))}
          </ul>
          <p className="text-lg md:text-xl mb-8 leading-relaxed max-w-2xl mx-auto">
            {t.tagline}
          </p>
          <a
            href="#contact"
            className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-2xl shadow hover:bg-gray-100 transition"
          >
            {t.cta}
          </a>
        </div>
      </section>

      {/* Companies Section */}
      <section id="companies" className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-10">{t.companiesTitle}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 items-center">
            <img src="/logos/company1.png" alt="AFM (Autoriteit Financiële Markten)" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company2.png" alt="Provincie Noord-Holland" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company3.png" alt="Budget Thuis" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company4.png" alt="European Medicines Agency" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company5.png" alt="Hiiper" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company6.png" alt="Pong" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company7.png" alt="Algorithm Audit" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company8.png" alt="Encode" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company9.png" alt="Gemeente 's-Hertogenbosch" className="h-12 mx-auto grayscale hover:grayscale-0 transition col-span-2 sm:col-span-1" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 max-w-5xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">{t.aboutTitle}</h3>
        <div className="space-y-4">
          {t.about.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed">{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-12 text-center">{t.experienceTitle}</h3>
          <div className="grid gap-8 md:grid-cols-2">
            {t.jobs.map((job) => (
              <div key={job.title} className="bg-white p-6 rounded-2xl shadow">
                <span className="inline-block bg-blue-50 text-blue-700 text-sm font-medium rounded-full px-3 py-1 mb-3">{job.sector}</span>
                <h4 className="font-semibold text-xl">{job.title}</h4>
                <p className="text-gray-600 mt-2">{job.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 max-w-5xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-6 text-center">{t.educationTitle}</h3>
        <div className="space-y-6">
          {t.education.map((item) => (
            <div key={item.title} className="bg-white rounded-2xl shadow p-6">
              <h4 className="text-xl font-semibold">{item.title}</h4>
              <div className="text-gray-600 mt-2">
                {item.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 max-w-4xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">{t.contactTitle}</h3>
        <p className="mb-8 text-lg text-gray-700">
          {t.contactText}
        </p>
        <a
          href="mailto:godwinacheampong89@gmail.com"
          className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-2xl shadow hover:bg-blue-700 transition"
        >
          {t.email}
        </a>
      </section>

      {/* Footer */}
    <footer className="bg-gray-800 text-gray-300 py-6">
      <div className="max-w-6xl mx-auto px-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Godwin Acheampong. {t.rights}</p>
        <p className="text-sm text-gray-400">
          {t.builtBy}
        </p>
      </div>
    </footer>
    </div>
  );
}
