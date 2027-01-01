export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row gap-2 justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight">Godwin Acheampong</h1>
          <nav className="flex gap-4 sm:gap-6 text-sm sm:text-base">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#experience" className="hover:text-blue-600">Experience</a>
            <a href="#education" className="hover:text-blue-600">Education</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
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
          <p className="text-xl md:text-2xl font-semibold mb-3">AI Project Lead & Engineer</p>
          <ul className="flex flex-wrap justify-center gap-2 mb-5 text-sm md:text-base">
            <li className="bg-white/15 rounded-full px-4 py-1">5+ years in data and AI</li>
            <li className="bg-white/15 rounded-full px-4 py-1">Government, finance and energy</li>
            <li className="bg-white/15 rounded-full px-4 py-1">RAG, AI agents and MLOps</li>
          </ul>
          <p className="text-lg md:text-xl mb-8 leading-relaxed max-w-2xl mx-auto">
            I help organisations take AI from idea to responsible production.
          </p>
          <a
            href="#contact"
            className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-2xl shadow hover:bg-gray-100 transition"
          >
            Work With Me
          </a>
        </div>
      </section>

      {/* Companies Section */}
      <section id="companies" className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-10">Companies I’ve Worked With</h3>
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
        <h3 className="text-3xl font-bold mb-6">About Me</h3>
        <p className="text-lg leading-relaxed">
          I lead the team that turns AI ambitions into working solutions. I set the roadmap, decide what we build first,
          and take final responsibility for getting AI implemented and used.
        </p>
        <p className="text-lg leading-relaxed mt-4">
          I know AI from three sides: I have built it as an engineer, assessed its use in the financial sector,
          and now lead its implementation in local government. That helps me make choices that work for users, management and regulators alike.
        </p>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-12 text-center">Experience</h3>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-white p-6 rounded-2xl shadow">
              <span className="inline-block bg-blue-50 text-blue-700 text-sm font-medium rounded-full px-3 py-1 mb-3">Local government</span>
              <h4 className="font-semibold text-xl">AI Project Lead</h4>
              <p className="text-gray-600 mt-2">I lead the AI team, decide the roadmap and carry main responsibility for AI implementation. Under my lead, we implemented an open-source AI infrastructure based on GovChat-NL, intended for 2,500 employees.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <span className="inline-block bg-blue-50 text-blue-700 text-sm font-medium rounded-full px-3 py-1 mb-3">Financial sector</span>
              <h4 className="font-semibold text-xl">AI Supervisor</h4>
              <p className="text-gray-600 mt-2">Assessed the use of AI in the financial sector, with a focus on governance, privacy, transparency and reliability. Translated the EU AI Act into practical guidelines and advised senior stakeholders.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <span className="inline-block bg-blue-50 text-blue-700 text-sm font-medium rounded-full px-3 py-1 mb-3">Energy</span>
              <h4 className="font-semibold text-xl">AI Engineer</h4>
              <p className="text-gray-600 mt-2">Responsible for the data and AI behind energy sourcing. I professionalised the infrastructure, making the process faster, more accurate and data-driven. Also built AI agents, RAG solutions and automated workflows.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <span className="inline-block bg-blue-50 text-blue-700 text-sm font-medium rounded-full px-3 py-1 mb-3">Public sector</span>
              <h4 className="font-semibold text-xl">Synthetic Data Expert – Fair AI</h4>
              <p className="text-gray-600 mt-2">Carried out a case study for DUO, the Dutch education agency, showing the potential of synthetic data to strengthen privacy and reduce bias.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <span className="inline-block bg-blue-50 text-blue-700 text-sm font-medium rounded-full px-3 py-1 mb-3">Consumer insights</span>
              <h4 className="font-semibold text-xl">Data Scientist</h4>
              <p className="text-gray-600 mt-2">Developed image classification, NLP and predictive models with TensorFlow, PyTorch and PySpark. Optimised models for efficient deployment using pruning, quantization and ONNX.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <span className="inline-block bg-blue-50 text-blue-700 text-sm font-medium rounded-full px-3 py-1 mb-3">Consulting and training</span>
              <h4 className="font-semibold text-xl">Data Consultant & Technology Trainer</h4>
              <p className="text-gray-600 mt-2">Advised organisations on data strategy, cloud platforms and analytics. Designed and delivered hands-on training in Python, Power Automate and data science.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 max-w-5xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-6 text-center">Education</h3>
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <h4 className="text-xl font-semibold">Master's Degree, Data Science | Cum Laude</h4>
            <p className="text-gray-600 mt-2">University of Amsterdam<br />Thesis: 'The effect of road artefacts on deer-vehicle collisions'</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <h4 className="text-xl font-semibold">Bachelor's Degree, Management in the Digital Age</h4>
            <p className="text-gray-600 mt-2">University of Amsterdam<br />Thesis: 'Role and importance of renewable energy in China’s economy'<br />Minor in Data Science and Artificial Intelligence</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 max-w-4xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">Contact Me</h3>
        <p className="mb-8 text-lg text-gray-700">
          Looking for someone to lead your AI project, or want to exchange ideas about responsible AI? I’d be happy to hear from you.
        </p>
        <a
          href="mailto:godwinacheampong89@gmail.com"
          className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-2xl shadow hover:bg-blue-700 transition"
        >
          Send an Email
        </a>
      </section>

      {/* Footer */}
    <footer className="bg-gray-800 text-gray-300 py-6">
      <div className="max-w-6xl mx-auto px-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Godwin Acheampong. All rights reserved.</p>
        <p className="text-sm text-gray-400">
          🚀 Built by me using React, Tailwind & Netlify
        </p>
      </div>
    </footer>
    </div>
  );
}
