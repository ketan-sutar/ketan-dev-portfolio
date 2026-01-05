"use client";

import Marquee from "react-fast-marquee";
import Image from "next/image";
import { BiLogoDjango } from "react-icons/bi";
import { SiMysql } from "react-icons/si";

const stacks = [
  { name: "JavaScript", logo: "/javascript.png" },
  { name: "React", logo: "/react.png" },
  { name: "Next.js", logo: "/nextjs.png" },
  { name: "Node.js", logo: "/nodejs.png" },
  { name: "Express.js", logo: "/express.png" },
  { name: "MongoDB", logo: "/mongodb.png" },
  { name: "Firebase", logo: "/firebase.png" },
  { name: "Python", logo: "/python.png" },
  { name: "Git", logo: "/git.png" },
  { name: "MySQL", logo: "/Mysql.png" },
  { name: "Django", icon: <BiLogoDjango size={20} /> },
];

const StackMarquee = () => {
  return (
    <div className="relative w-full overflow-hidden py-6 bg-black">
      <Marquee
        speed={35}
        pauseOnHover
        pauseOnClick
        gradient
        gradientColor={[0, 0, 0]}
        direction="right"
      >
        {stacks.map((stack, index) => (
          <div
            key={index}
            className="mx-4 flex items-center gap-3
                       px-6 py-2 rounded-full
                       bg-white/90 backdrop-blur
                       border border-gray-200
                       shadow-sm
                       text-gray-900
                       text-sm font-medium
                       hover:shadow-md transition-all"
          >
            {/* Image logo */}
            {stack.logo && (
              <Image
                src={stack.logo}
                alt={stack.name}
                width={18}
                height={18}
                className="object-contain"
              />
            )}

            {/* React icon */}
            {stack.icon && (
              <span className="flex items-center text-gray-800">
                {stack.icon}
              </span>
            )}

            <span>{stack.name}</span>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default StackMarquee;
