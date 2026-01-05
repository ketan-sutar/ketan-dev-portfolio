import React from "react";

/* ================= EXPERIENCE DATA ================= */
const experiences = [
  {
    company: "CodTech IT Solutions",
    role: "React.js Web Development Intern",
    date: "06/2025 – 08/2025",
  },
  {
    company: "CSRBOX (IBM SkillsBuild)",
    role: "Front-End Web Development Intern",
    date: "06/2024 – 08/2024",
  },
  {
    company: "Bloomzen Infosolutions",
    role: "Python Application Design Intern",
    date: "07/2022 – 08/2022",
  },
];

/* ================= CERTIFICATE DATA ================= */
const certificates = [
  {
    title: "Generative AI",
    platform: "Internshala Trainings",
    duration: "01/2025 – 02/2025",
    description:
      "Completed a 6-week training covering Python, AI concepts, and web technologies.",
  },
  {
    title: "Machine Learning",
    platform: "Internshala Trainings",
    duration: "11/2024 – 01/2025",
    description:
      "Completed an 8-week program focused on data analytics and machine learning techniques.",
  },
  {
    title: "React.js",
    platform: "Internshala Trainings",
    duration: "02/2024 – 03/2024",
    description:
      "Completed a 6-week training on React.js with backend integration and project work.",
  },
  {
    title: "Virtual Experience Programs",
    platform: "Forage (BCG GenAI Consulting & Skyscanner)",
    duration: "2024",
    description:
      "Gained hands-on exposure to AI consulting and front-end engineering through real-world simulations.",
  },
];

const ExperiencePage = () => {
  return (
    <section className="bg-black text-white px-6 py-24">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* ================= EXPERIENCE TITLE ================= */}
        <h2 className="text-4xl md:text-5xl font-extrabold">
          MY EXPERTISE
        </h2>

        {/* ================= EXPERIENCE GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white/5 border border-white/10 
                         p-7 shadow-md
                         hover:bg-white/10 transition
                         flex flex-col justify-between"
            >
              <div>
                <p className="text-sm text-gray-400 mb-1">
                  {exp.company}
                </p>

                <h3 className="text-lg font-semibold mb-3">
                  {exp.role}
                </h3>
              </div>

              <p className="text-sm text-gray-500">
                {exp.date}
              </p>
            </div>
          ))}
        </div>

        {/* ================= CERTIFICATION TITLE ================= */}
        <h2 className="text-4xl md:text-5xl font-extrabold">
          CERTIFICATIONS & LEARNING
        </h2>

        {/* ================= CERTIFICATES GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white/5 border border-white/10 
                         p-7 shadow-md
                         hover:bg-white/10 transition
                         flex flex-col"
            >
              <p className="text-sm text-gray-400 mb-1">
                {cert.platform}
              </p>

              <h3 className="text-lg font-semibold mb-1">
                {cert.title}
              </h3>

              <p className="text-sm text-gray-500 mb-3">
                {cert.duration}
              </p>

              <p className="text-sm text-gray-400 leading-relaxed">
                {cert.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ExperiencePage;
