import React from "react";

const Skills: React.FC = () => {
  const skills: string[] = [
    "Python", "PHP", "JavaScript (ES6+)", "React.js", "TypeScript",
    "Django", "Laravel", "Drupal",
    "PostgresSQL", "MySQL", "Git", "Linux", "CI/CD"
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {skills.map((skill, idx) => (
          <div key={idx} className="p-4 bg-white rounded-lg shadow text-center font-medium">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
