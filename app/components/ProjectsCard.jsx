"use client";
import { FaGithub } from "react-icons/fa";

const ProjectsCard = ({ project }) => {
  return (
  <div
  className="group relative max-w-sm rounded-3xl overflow-hidden
             bg-gray-900 border border-gray-800
             shadow-lg transition-all duration-300
             hover:shadow-2xl hover:-translate-y-1"
>
  <div className="p-6 space-y-4">

    {/* Tech Stack */}
    <div
      className="flex gap-2 flex-wrap mb-2
                 transition-opacity duration-300
                 opacity-100 group-hover:opacity-0"
    >
      {project.tools.slice(0, 3).map((tool, index) => (
        <span
          key={index}
          className="px-3 py-1 text-xs rounded-full
                     bg-gray-800 text-gray-300 border border-gray-700"
        >
          {tool}
        </span>
      ))}
    </div>

    {/* Title */}
    <h3
      className="text-xl font-semibold text-white
                 transition-opacity duration-300
                 opacity-100 group-hover:opacity-0"
    >
      {project.title}
    </h3>

    {/* Description */}
    <p
      className="text-sm text-gray-400 mt-1
                 transition-opacity duration-300
                 opacity-100 group-hover:opacity-0"
    >
      {project.description[0]}
    </p>

    {/* Date */}
    {project.date && (
      <p
        className="text-xs text-gray-500 mt-1
                   transition-opacity duration-300
                   opacity-100 group-hover:opacity-0"
      >
        {project.date}
      </p>
    )}

    {/* GitHub Overlay */}
    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 flex items-center justify-center
                   opacity-0 group-hover:opacity-100
                   transition-all duration-300
                   bg-black/90 text-white font-medium
                   rounded-3xl"
      >
        <FaGithub className="mr-2 text-lg" />
        View on GitHub
      </a>
    )}

  </div>
</div>

  );
};

export default ProjectsCard;
