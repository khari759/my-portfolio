import React from "react";

interface Job {
  company: string;
  role: string;
  period: string;
  details: string[];
}

const Experience: React.FC = () => {
  const jobs: Job[] = [
    {
      company: "Infanion Software Solutions Pvt Ltd",
      role: "Associate Software Developer",
      period: "03/2023 – Present",
      details: [
        "Worked on web apps with Python/Django, TypeScript, ReactJS, PSQL, Drupal, Laravel.",
        "Applied SOLID principles for scalable & maintainable code."
      ]
    },
    {
      company: "Infanion Software Solutions Pvt Ltd",
      role: "Trainee Software Developer",
      period: "09/2022 – 03/2023",
      details: [
        "Web development with PHP, JavaScript, CSS, Drupal.",
        "Built & integrated RESTful APIs with Django REST Framework."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-white">
      <h2 className="text-3xl font-bold mb-10 text-center">Experience</h2>
      <div className="max-w-4xl mx-auto space-y-8">
        {jobs.map((job, idx) => (
          <div key={idx} className="p-6 border rounded-lg shadow">
            <h3 className="text-xl font-bold">{job.role}</h3>
            <p className="text-gray-600">{job.company} | {job.period}</p>
            <ul className="list-disc ml-6 mt-2">
              {job.details.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
