import React from "react";

const Servicepage = () => {
  return (
    <section className="bg-black px-6 py-16">
      <div className="max-w-7xl mx-auto">
        {/* ABOUT SECTION */}
        <div className="mb-24 rounded-3xl bg-black px-10 py-16 border border-white/10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8">
            ABOUT ME
          </h2>

          <p className="max-w-5xl text-lg md:text-xl leading-relaxed text-gray-400">
            <span className="mr-2">⚡</span>
            My mission is to assist startups and enterprises in creating modern
            web apps and AI-driven solutions that automate workflows and deliver
            <span className="text-white font-semibold">
              {" "}superior digital experiences
            </span>
            .
          </p>
        </div>

        {/* SERVICES SECTION */}
        <div className="mt-32">
          <h2 className="mb-12 text-4xl md:text-5xl font-extrabold text-white">
            How Can I Assist You?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition">
              <h3 className="text-lg font-semibold text-white mb-3">
                Full-Stack Development
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                I build fast, scalable web apps using React, Next.js, Node.js,
                and MongoDB.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition">
              <h3 className="text-lg font-semibold text-white mb-3">
                AI & Automation
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                I create AI-powered tools and automation workflows using Python
                and ML models.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition">
              <h3 className="text-lg font-semibold text-white mb-3">
                Frontend Engineering
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                I design responsive, modern, and user-friendly interfaces with
                React and Tailwind CSS.
              </p>
            </div>

            {/* Card 4 */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition">
              <h3 className="text-lg font-semibold text-white mb-3">
                Backend & API Development
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                I develop secure APIs, authentication systems, and optimized
                database architectures.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicepage;
