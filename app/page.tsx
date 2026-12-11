
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-2xl font-bold text-green-400">
          Harshitha.
        </h1>

        <div className="flex gap-6">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section id="home" className="text-center py-32 px-5">
        <p className="text-green-400 mb-5">
          Welcome to my portfolio
        </p>

        <h2 className="text-5xl font-bold">
          Hi, I'm Harshitha
        </h2>

        <h3 className="text-2xl text-green-400 mt-5">
          AI & ML Student | Web Developer
        </h3>

        <p className="text-gray-400 mt-6">
          Passionate about technology and building modern websites.
        </p>

        <a href="#contact"
          className="inline-block bg-green-500 text-black px-6 py-3 mt-8 rounded-lg">
          Contact Me
        </a>
      </section>

      {/* About */}
      <section id="about" className="text-center py-20 px-5">
        <h2 className="text-3xl font-bold mb-6">
          About Me
        </h2>

        <p className="text-gray-400 max-w-xl mx-auto">
          I am an Artificial Intelligence and Machine Learning
          student interested in web development, programming
          and innovative technologies.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="text-center py-20">
        <h2 className="text-3xl font-bold mb-8">
          My Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {["Python", "React", "Next.js", "TypeScript",
            "Tailwind CSS", "SQL", "Machine Learning"].map(skill => (
            <span key={skill}
              className="border border-green-400 text-green-400 px-6 py-3 rounded-lg">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="text-center py-20">
        <h2 className="text-3xl font-bold mb-6">
          Contact Me
        </h2>

        <p className="text-gray-400">
          Let's connect and work together!
        </p>

        <a href="mailto:your-email@gmail.com"
          className="text-green-400 underline mt-5 inline-block">
          Email Me
        </a>
      </section>

      <footer className="text-center py-6 text-gray-500">
        © 2026 Harshitha. All Rights Reserved.
      </footer>

    </main>
  );
}
