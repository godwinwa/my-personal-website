export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight">Godwin Acheampong</h1>
          <nav className="space-x-6">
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
          <p className="text-lg md:text-xl mb-8 leading-relaxed max-w-2xl mx-auto">
            I help regulated organisations take AI from idea to responsible production.
          </p>
          <a
            href="#contact"
            className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-2xl shadow hover:bg-gray-100 transition"
          >
            Work With Me
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 max-w-5xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">About Me</h3>
        <p className="text-lg leading-relaxed">
          I lead AI projects in organisations where trust, privacy and regulation matter. My experience covers three sides of AI:
          building it as an engineer, assessing it at the Dutch financial regulator (AFM), and leading its implementation in local government.
        </p>
        <p className="text-lg leading-relaxed mt-4">
          I work with RAG, AI agents and MLOps, and translate the EU AI Act and GDPR into practical choices. I bring management,
          engineers, legal and security together to deliver AI that people can use and trust.
        </p>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-12 text-center">Experience</h3>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-white p-6 rounded-2xl shadow">
              <h4 className="font-semibold text-xl">AI Project Lead / AI Engineer</h4>
              <p className="text-sm text-gray-500 mt-1">Gemeente Den Bosch | Oct 2026 – present</p>
              <p className="text-gray-600 mt-2">Leading AI projects from first idea to implementation. I develop RAG solutions that give employees reliable access to internal knowledge, and work with privacy, security and legal specialists on responsible use.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h4 className="font-semibold text-xl">AI Project Lead / AI Supervisor</h4>
              <p className="text-sm text-gray-500 mt-1">AFM | Mar 2025 – Sep 2026</p>
              <p className="text-gray-600 mt-2">Coordinated AI initiatives and assessed AI applications for governance, privacy, security, transparency and reliability. Translated the EU AI Act into practical guidelines and risk controls, and advised senior stakeholders.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h4 className="font-semibold text-xl">AI Engineer</h4>
              <p className="text-sm text-gray-500 mt-1">Budget Thuis | Sep 2023 – Feb 2025</p>
              <p className="text-gray-600 mt-2">Built AI agents, RAG solutions and automated workflows with Python, LLMs and n8n. Set up MLOps foundations with MLflow, Airflow and GitHub Actions, and guided projects from proof of concept to production.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h4 className="font-semibold text-xl">Synthetic Data Expert – Fair AI</h4>
              <p className="text-sm text-gray-500 mt-1">Algorithm Audit | Jan 2024 – Jul 2024, freelance</p>
              <p className="text-gray-600 mt-2">Carried out a case study for DUO, the Dutch education agency, showing the potential of synthetic data to strengthen privacy and reduce bias.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h4 className="font-semibold text-xl">Data Scientist</h4>
              <p className="text-sm text-gray-500 mt-1">Hipper | Oct 2021 – Jun 2023</p>
              <p className="text-gray-600 mt-2">Developed image classification, NLP and predictive models with TensorFlow, PyTorch and PySpark. Optimised models for efficient deployment using pruning, quantization and ONNX.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h4 className="font-semibold text-xl">Data Consultant & Technology Trainer</h4>
              <p className="text-gray-600 mt-2">Advised organisations on data strategy, cloud platforms and analytics. Designed and delivered hands-on training in Python, Power Automate and data science.</p>
            </div>
          </div>
        </div>
      </section>

            {/* Companies Section */}
      <section id="companies" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-12">Companies I’ve Worked With</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center">
            {/* Replace these logo file names with your own */}
            <img src="/logos/company1.png" alt="Company 1" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company2.png" alt="Company 2" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company3.png" alt="Company 3" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company4.png" alt="Company 4" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company5.png" alt="Company 5" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company6.png" alt="Company 6" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company7.png" alt="Company 7" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
            <img src="/logos/company8.png" alt="Company 8" className="h-12 mx-auto grayscale hover:grayscale-0 transition" />
          </div>
        </div>
      </section>


      {/* Education Section */}
      <section id="education" className="py-20 max-w-5xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-6 text-center">Education</h3>
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <h4 className="text-xl font-semibold">Master's Degree, Information Studies | Cum Laude</h4>
            <p className="text-gray-600 mt-2">University of Amsterdam<br />Thesis: 'The effect of road artefacts on deer-vehicle collisions'</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <h4 className="text-xl font-semibold">Bachelor's Degree, Business Administration</h4>
            <p className="text-gray-600 mt-2">University of Amsterdam<br />Thesis: 'Role and importance of renewable energy in China’s economy'<br />Minor in Data Science and Artificial Intelligence</p>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="pb-20 max-w-5xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-6 text-center">Certifications</h3>
        <div className="bg-white rounded-2xl shadow p-6">
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Databricks Certified Machine Learning Engineer Associate (2026)</li>
            <li>Machine Learning, Stanford University (2023)</li>
            <li>Microsoft Azure AI Fundamentals (2023)</li>
            <li>Microsoft Azure Fundamentals (2023)</li>
            <li>AWS Certified Cloud Practitioner (2021)</li>
          </ul>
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
