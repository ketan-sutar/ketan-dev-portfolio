import Home from "./components/Home";
import Servicepage from "./components/Servicepage";
import ProjectPage from "./components/ProjectPage";

import ExperiencePage from "./components/ExperiencePage";
import LastPage from "./components/LastPage";
import Footer from "./components/Footer";
// import ProjectsCard from "./components/ProjectsCard";
import React from "react";
import StackMarquee from "./components/StackMarquee"

export default function HomePage() {
  return (
    <div>
      <Home />
      <StackMarquee/>
      <Servicepage/>
      <ProjectPage/>
      <ExperiencePage/>
      <LastPage/>
      <Footer/>
      {/* <ProjectsCard/> */}
    </div>
  );
}
