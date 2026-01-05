import React from "react";
import ProjectsCard from "./ProjectsCard";

const projects = [
  {
    title: "Resume Skill Matcher AI",
    tools: [
      "React.js",
      "Next.js",
      "Python",
      "Docker",
      "Machine Learning",
      "SentenceTransformer",
    ],
    date: "Ongoing",
    description: [
      "Building a microservices-based AI platform for resume parsing and job matching with ATS scoring.",
      "Enhanced semantic similarity scoring using SentenceTransformer, improving match accuracy by 35%.",
    ],
    github: "https://github.com/yourusername/resume-skill-matcher-ai",
  },

  {
    title: "AI-Powered Travel Plan Generator",
    tools: ["React.js", "Node.js", "Tailwind CSS", "Firebase", "Leaflet Maps"],
    date: "Jan 2025 – Mar 2025",
    description: [
      "Developed a full-stack travel planning application with dynamic itinerary generation and interactive maps.",
      "Built secure Firebase APIs supporting multi-user access for over 1,500 users.",
      "Created a responsive React.js frontend with Tailwind CSS, improving mobile UX by 30%.",
    ],
    github: "https://github.com/yourusername/ai-travel-planner",
  },

  {
    title: "Stock Price Prediction",
    tools: ["Python", "Linear Regression", "Pandas", "Scikit-learn"],
    date: "Sep 2024 – Oct 2024",
    description: [
      "Constructed a Linear Regression model for stock price forecasting achieving MAE of 2.21 and RMSE of 5.06.",
      "Streamlined feature engineering with lagged data, boosting prediction accuracy by 18%.",
    ],
    github: "https://github.com/yourusername/stock-price-prediction",
  },
];

const ProjectPage = () => {
  return (
    <section className="bg-black text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-center">
          Things I’ve Worked On
        </h1>

        {/* Project Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projects.map((project, index) => (
            <ProjectsCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectPage;
