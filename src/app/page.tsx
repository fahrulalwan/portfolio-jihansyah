"use client";

import { useState } from "react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((state) => !state);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Header */}
      <header className="bg-slate-900/70 backdrop-blur-lg sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-white">
            Muhamad Jihansyah
          </a>
          <div className="hidden md:flex space-x-6 items-center">
            <a href="#about" className="hover:text-sky-400 transition-colors">
              Tentang Saya
            </a>
            <a
              href="#experience"
              className="hover:text-sky-400 transition-colors"
            >
              Pengalaman
            </a>
            <a href="#skills" className="hover:text-sky-400 transition-colors">
              Keahlian
            </a>
            <a
              href="#contact"
              className="bg-sky-500 hover:bg-sky-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Kontak
            </a>
          </div>
          <button
            onClick={toggleMobileMenu}
            className="md:hidden text-white focus:outline-none"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </nav>
        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`${isMobileMenuOpen ? "block" : "hidden"} md:hidden px-6 pb-4 space-y-2`}
        >
          <a
            href="#about"
            onClick={closeMobileMenu}
            className="block hover:text-sky-400 transition-colors"
          >
            Tentang Saya
          </a>
          <a
            href="#experience"
            className="block hover:text-sky-400 transition-colors"
          >
            Pengalaman
          </a>
          <a
            href="#skills"
            className="block hover:text-sky-400 transition-colors"
          >
            Keahlian
          </a>
          <a
            href="#contact"
            className="block bg-sky-500 hover:bg-sky-600 text-white font-medium mt-2 py-2 px-4 rounded-lg text-center transition-colors"
          >
            Kontak
          </a>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <section id="home" className="text-center py-20">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4">
            Muhamad Jihansyah
          </h1>
          <p className="text-2xl text-sky-400 font-semibold mb-8">
            Software Engineer
          </p>
          <p className="max-w-3xl mx-auto text-lg text-slate-400 mb-10">
            Backend Engineer berpengalaman dengan rekam jejak yang terbukti di
            berbagai industri. Tertarik pada peran sebagai system analyst, data
            science, solution architect, dan project manager.
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="https://www.linkedin.com/in/muhamad-jihansyah/"
              target="_blank"
              className="bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center space-x-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-sky-400"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:jihansyahmuhamad1@gmail.com"
              className="bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center space-x-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-sky-400"
              >
                <path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z" />
              </svg>
              <span>Email</span>
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20">
          <h2 className="text-3xl font-bold text-slate-200 mb-8 text-center">
            Tentang Saya
          </h2>
          <div className="max-w-4xl mx-auto bg-slate-800 rounded-xl p-8 shadow-lg">
            <p className="text-lg leading-relaxed text-slate-300">
              Saya adalah seorang Backend Engineer berpengalaman dengan rekam
              jejak yang terbukti di industri perbankan, asuransi, ERP,
              marketing tools, dan telekomunikasi. Mahir dalam metodologi Scrum
              dan terampil dalam Java Spring Boot, Spring Batch, dan Spring Boot
              Reactive. Ahli dalam berbagai database seperti Apache Kudu, MySQL,
              SQL Server, PostgreSQL, Oracle, dan NoSQL. Saya juga berpengalaman
              dengan Camunda untuk BPMN, Kafka dan RabbitMQ, serta Apache POI
              untuk spreadsheet. Saya memiliki minat besar untuk berkembang
              menjadi system analyst, data scientist, solution architect, atau
              project manager.
            </p>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20">
          <h2 className="text-3xl font-bold text-slate-200 mb-8 text-center">
            Pengalaman Kerja
          </h2>
          <div className="max-w-4xl mx-auto relative timeline pl-10">
            {/* Timeline Item */}
            <div className="mb-12 relative timeline-item">
              <h3 className="text-xl font-bold text-sky-400">Team Lead</h3>
              <p className="text-slate-400 mb-1">
                Reliable Bussiness Technology Sdn Bhd | Nov 2024 - Sekarang
              </p>
              <p className="mb-3">
                Memimpin tim dalam mengembangkan platform notifikasi berperforma
                tinggi (ENP) yang mendukung push notification, SMS, dan email
                dengan arsitektur Hexagonal, Kafka Reactive, dan Reactive
                Programming.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Java 17
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Spring Webflux
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Hexagonal Architecture
                </span>
              </div>
            </div>
            {/* Timeline Item */}
            <div className="mb-12 relative timeline-item">
              <h3 className="text-xl font-bold text-sky-400">
                Development Lead
              </h3>
              <p className="text-slate-400 mb-1">
                Appfuxion Sdn Bhd | Jan 2024 - Nov 2024
              </p>
              <p className="mb-3">
                Memimpin 12 developer dalam integrasi sistem dengan platform
                eInvoice pemerintah Malaysia, mencakup fitur seperti auto
                invoice generation, user management, dan rekonsiliasi.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  React JS
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Java 17
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Spring Boot
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  PostgreSQL
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Azure DevOps
                </span>
              </div>
            </div>
            {/* Timeline Item */}
            <div className="mb-12 relative timeline-item">
              <h3 className="text-xl font-bold text-sky-400">
                Lead Backend Engineer
              </h3>
              <p className="text-slate-400 mb-1">
                Appfuxion Sdn Bhd | Jul 2023 - Des 2023
              </p>
              <p className="mb-3">
                Memimpin 15 backend developer untuk aplikasi trading Titan by
                Maybank, terlibat dalam MVP untuk pasar Malaysia dan Indonesia,
                serta desain awal untuk perdagangan global.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Java 17
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Spring Reactor
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Oracle
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  WebSocket
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Redis
                </span>
              </div>
            </div>
            {/* Timeline Item */}
            <div className="mb-12 relative timeline-item">
              <h3 className="text-xl font-bold text-sky-400">
                Lead Backend Engineer
              </h3>
              <p className="text-slate-400 mb-1">
                Akar Inti Technology | Sep 2022 - Apr 2023
              </p>
              <p className="mb-3">
                Memimpin proyek My BCA Business, mengembangkan sistem
                microservice Supply Chain Finance (SCF) untuk mengoptimalkan
                likuiditas dan mengelola risiko keuangan.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Java 11
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Spring Boot
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Oracle
                </span>
                <span className="bg-slate-700 text-sky-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                  Kafka
                </span>
              </div>
            </div>
            {/* Other experiences can be added here following the same structure */}
          </div>
          <p className="text-center text-slate-400">
            Dan banyak pengalaman lainnya sejak 2016.
          </p>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20">
          <h2 className="text-3xl font-bold text-slate-200 mb-8 text-center">
            Keahlian Inti
          </h2>
          <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-4">
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Java
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Spring Boot
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Go
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Microservices
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Hexagonal Architecture
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Kafka
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Docker
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Oracle
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              SQL Server
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              PostgreSQL
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Azure DevOps
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Jenkins
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              System Analysis
            </span>
            <span className="bg-slate-800 text-slate-200 text-base font-medium px-4 py-2 rounded-lg">
              Database Management
            </span>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-20">
          <h2 className="text-3xl font-bold text-slate-200 mb-8 text-center">
            Pendidikan
          </h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-sky-400">
                Magister Komputer
              </h3>
              <p className="text-slate-400 mb-2">
                Universitas Pamulang | 2022 - 2025
              </p>
              <p className="font-medium">IPK: 3.86 / 4.00</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-sky-400">
                S.Tr.Kom (Sistem Informasi)
              </h3>
              <p className="text-slate-400 mb-2">
                Universitas Pamulang | 2017 - 2021
              </p>
              <p className="font-medium">IPK: 3.86 / 4.00</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 border-t border-slate-800">
        <div className="container mx-auto px-6 py-10 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Hubungi Saya</h2>
          <p className="text-slate-400 mb-6 max-w-xl mx-auto">
            Saya selalu terbuka untuk diskusi mengenai peluang baru atau sekadar
            bertukar pikiran tentang teknologi. Jangan ragu untuk menghubungi
            saya.
          </p>
          <a
            href="mailto:jihansyahmuhamad1@gmail.com"
            className="text-sky-400 text-lg hover:underline"
          >
            jihansyahmuhamad1@gmail.com
          </a>
          <div className="flex justify-center space-x-6 mt-8">
            <a
              href="https://www.linkedin.com/in/muhamad-jihansyah/"
              target="_blank"
              className="text-slate-400 hover:text-sky-400 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
          <p className="text-slate-500 mt-10 text-sm">
            &copy; 2025 Muhamad Jihansyah. Dibuat dengan cinta dan kode.
          </p>
        </div>
      </footer>
    </>
  );
}
