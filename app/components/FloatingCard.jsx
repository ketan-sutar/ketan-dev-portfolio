import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";

const FloatingCard = () => {
  const componentsArray = [
    "Paragraph",
    "Heading",
    "Typography",
    "Image",
    "Button",
    "Form",
    "Input",
    "Card",
    "Modal",
    "Table",
    "Navbar",
    "Sidebar",
    "Chart",
    "List",
    "Accordion",
    "APIRequest",
    "DataTable",
    "AIComponent",
    "CodeBlock",
  ];
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const speed = 150; // typing speed

  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentText = componentsArray[textIndex];

      if (isTyping) {
        // Typing effect
        if (charIndex < currentText.length) {
          setDisplayText(currentText.slice(0, charIndex + 1) + "|");
          setCharIndex(charIndex + 1);
        } else {
          setIsTyping(false);
        }
      } else {
        // Deleting effect
        if (charIndex > 0) {
          setDisplayText(currentText.slice(0, charIndex - 1) + "|");
          setCharIndex(charIndex - 1);
        } else {
          setIsTyping(true);
          setTextIndex((textIndex + 1) % componentsArray.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isTyping, textIndex]);

  return (
    <div className="absolute left-[-60px] top-28 bg-white/10 backdrop-blur-lg rounded-xl p-4 w-44 shadow-lg">
      <div className="flex items-center gap-2 text-sm text-gray-300 mb-1">
        <FaSearch />
        <ul>{displayText}</ul>
      </div>
    </div>
  );
};

export default FloatingCard;
