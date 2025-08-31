import React from "react";

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="p-6 bg-white rounded-lg shadow">
          <h3 className="font-bold text-xl mb-2">AbsoluteCORE - Payroll Management</h3>
          <p className="text-gray-600">
            Streamlined payroll solution for Belgian enterprises with Python, Django, 
            TypeScript, Redux, and PostgreSQL.
          </p>
          <ul className="list-disc ml-6 mt-2">
            <li>Automated payroll with contracts, payslips, attendance.</li>
            <li>Role-based dashboards & responsive UI.</li>
            <li>API integrations like Bright Staffing for synchronization.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects;
