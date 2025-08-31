import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gray-900 text-white text-center">
      <h1 className="text-5xl font-bold">Hi, I'm Hari Krishna 👋</h1>
      <p className="mt-4 text-xl text-gray-300">
        Full Stack Developer | React & Django | Python | TypeScript
      </p>
      <div className="mt-6 flex gap-4">
        <a
          href="mailto:hari646592@gmail.com"
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg"
        >
          Hire Me
        </a>
        <a
          href="https://www.linkedin.com/in/hari-krishna-komire/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2 border border-white rounded-lg hover:bg-white hover:text-gray-900"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
};

export default Hero;
