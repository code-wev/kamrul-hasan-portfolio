import React from "react";
import Title from "../ui/title";
import {
  FaReact,
  FaJsSquare,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from "react-icons/fa";
import {
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiFirebase,
  SiExpress,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { name: "React", icon: <FaReact size={40} className="text-primary" /> },
  {
    name: "JavaScript",
    icon: <FaJsSquare size={40} className="text-warning" />,
  },
  {
    name: "TypeScript",
    icon: <SiTypescript size={40} className="text-primary" />,
  },
  { name: "MongoDB", icon: <SiMongodb size={40} className="text-success" /> },
  { name: "MySQL", icon: <SiMysql size={40} className="text-info" /> },
  { name: "NextJS", icon: <SiNextdotjs size={40} className="text-dark" /> },
  { name: "Firebase", icon: <SiFirebase size={40} className="text-warning" /> },
  {
    name: "Express Js",
    icon: <SiExpress size={40} className="text-secondary" />,
  },
  { name: "Node Js", icon: <FaNodeJs size={40} className="text-success" /> },
  { name: "Figma", icon: <FaFigma size={40} className="text-danger" /> },
  { name: "Git", icon: <FaGitAlt size={40} className="text-danger" /> },
  { name: "GitHub", icon: <FaGithub size={40} className="text-dark" /> },
];

const Skills = () => {
  return (
    <section
      id="skills"
      style={{
        paddingTop: "80px",
        paddingBottom: "130px",
        backgroundColor: "#e6eaee",
      }}
    >
      <div className="container text-center">
        {/* Section Title */}
        {/* <p className="text-uppercase text-muted fw-medium mb-1">Skills</p>
        <h2 className="fw-bold">Tech Stack</h2> */}
        <Title>
          <p>Skills</p>
          <h2>Tech Stack</h2>
        </Title>
        {/* Skills Grid */}
        <div className="row g-4">
          {skills.map((skill, index) => (
            <div key={index} className="col-6 col-md-4 col-lg-3">
              <div className="card shadow-sm border-0 p-3 h-100 d-flex flex-column align-items-center justify-content-center">
                {skill.icon}
                <h6 className="mt-3 mb-0">{skill.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
