import Navbar from "./components/Navbar";
import { motion } from "framer-motion";
import profileImg from "./assets/profile.jpeg";

import { SiTypescript } from "react-icons/si";

import {
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function App() {
  return (
    <>
      <Navbar />
     


      {/* ================= HOME ================= */}
      <section
        id="home"
        className="min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-20 pt-24 bg-gradient-to-br from-purple-300 via-pink-200 to-yellow-200"
      >
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 space-y-6"
        >
          <h1 className="text-5xl font-bold text-gray-800">
            Hi, I'm <span className="text-purple-700">Yasaswini Reddy</span>
          </h1>

          <p className="text-lg text-gray-700">
    AI & Web Developer passionate about building intelligent,
    scalable applications.
  </p>

  {/* NEW PROFESSIONAL POINT */}
  <p className="text-md text-purple-800 font-medium bg-purple-100 px-4 py-2 rounded-lg inline-block">
    Focused on developing efficient, user-centered solutions
    using modern technologies and AI-driven approaches.
  </p>


          <div className="flex gap-4 mt-6">
  <a
    href="#projects"
    className="px-6 py-3 bg-purple-700 text-white rounded-full shadow-lg hover:bg-purple-800 transition"
  >
    View My Work
  </a>

  <a
    href="/Yasaswini_reddy_Resume.pdf"
    download
    className="px-6 py-3 bg-white text-purple-700 border-2 border-purple-700 rounded-full shadow-md hover:bg-purple-700 hover:text-white transition"
  >
    Download Resume
  </a>
</div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 flex justify-center mt-10 md:mt-0 relative"
        >
          <div className="absolute w-80 h-80 bg-purple-400 rounded-full blur-3xl opacity-30"></div>
          <img
  src={profileImg}
  alt="Yasaswini"
  className="relative w-72 h-72 object-cover rounded-full shadow-2xl border-4 border-white"
/>



          
        </motion.div>
      </section>

      {/* ================= ABOUT ================= */}
<section
  id="about"
  className="py-24 px-8 md:px-20 bg-gradient-to-r from-blue-200 to-indigo-300"
>
  <h2 className="text-3xl font-bold text-white mb-12 text-center">
    About Me
  </h2>

  <div className="bg-white p-12 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300">
    <p className="text-gray-700 leading-relaxed text-lg">
      I am a motivated Computer Science (AI & ML) student with a strong
      foundation in software development and artificial intelligence.
      Through academic learning, internships, and hands-on projects,
      I have gained practical experience in Python, JavaScript, React,
      and machine learning concepts.
      <br /><br />
      I focus on developing efficient, scalable, and maintainable
      software solutions while continuously improving my problem-solving
      skills and technical expertise. My experience includes working on
      AI-based applications, integrating machine learning models, and
      contributing to data validation processes in LLM development.
    </p>
  </div>
</section>

{/* ================= SKILLS ================= */}
<section
  id="skills"
  className="py-24 px-8 md:px-20 bg-gradient-to-r from-purple-200 via-pink-200 to-indigo-200"
>
  <h2 className="text-3xl font-bold text-purple-800 mb-16 text-center">
    Skills & Technologies
  </h2>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10">

    {/* Python */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
      className="bg-white p-8 rounded-2xl shadow-xl text-center group hover:shadow-2xl transition"
    >
      <FaPython className="text-6xl text-blue-600 mx-auto mb-4 group-hover:rotate-6 transition" />
      <p className="font-semibold text-gray-700">Python</p>
    </motion.div>

    {/* JavaScript */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
      className="bg-white p-8 rounded-2xl shadow-xl text-center group hover:shadow-2xl transition"
    >
      <FaJsSquare className="text-6xl text-yellow-500 mx-auto mb-4 group-hover:rotate-6 transition" />
      <p className="font-semibold text-gray-700">JavaScript</p>
    </motion.div>

    {/* React */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
      className="bg-white p-8 rounded-2xl shadow-xl text-center group hover:shadow-2xl transition"
    >
      <FaReact className="text-6xl text-cyan-500 mx-auto mb-4 group-hover:rotate-6 transition" />
      <p className="font-semibold text-gray-700">React</p>
    </motion.div>

    {/* HTML */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
      className="bg-white p-8 rounded-2xl shadow-xl text-center group hover:shadow-2xl transition"
    >
      <FaHtml5 className="text-6xl text-orange-600 mx-auto mb-4 group-hover:rotate-6 transition" />
      <p className="font-semibold text-gray-700">HTML</p>
    </motion.div>

    {/* CSS */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
      className="bg-white p-8 rounded-2xl shadow-xl text-center group hover:shadow-2xl transition"
    >
      <FaCss3Alt className="text-6xl text-blue-500 mx-auto mb-4 group-hover:rotate-6 transition" />
      <p className="font-semibold text-gray-700">CSS</p>
    </motion.div>

    {/* Git */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
      className="bg-white p-8 rounded-2xl shadow-xl text-center group hover:shadow-2xl transition"
    >
      <FaGithub className="text-6xl text-gray-800 mx-auto mb-4" />
<p>GitHub</p>

    </motion.div>

  </div>
</section>



      
      {/* ================= PROJECTS ================= */}
<section
  id="projects"
  className="py-24 px-8 md:px-20 bg-gradient-to-r from-yellow-200 to-orange-200"
>
  <h2 className="text-3xl font-bold text-white-800 mb-12 text-center">
    Projects
  </h2>

  <div className="space-y-10">

    {/* SkinHealth AI */}
    <div className="bg-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition">
      <h3 className="text-xl font-semibold mb-3">
        SkinHealth AI
      </h3>

      <p className="text-gray-600 mb-6">
       Developed an AI-powered skin disease detection system integrating a machine learning model with a responsive web interface. Implemented secure authentication, image-based diagnosis, and user profile management to enhance usability and data security. Designed the system to provide accurate predictions with an intuitive and modern user experience.
      </p>

      {/* Tech Icons */}
      <div className="flex gap-4 text-2xl">
        <FaPython className="text-blue-600" title="Python" />
        <FaReact className="text-cyan-500" title="React" />
        <FaJsSquare className="text-yellow-500" title="JavaScript" />
        <FaHtml5 className="text-orange-600" title="HTML" />
        <FaCss3Alt className="text-blue-500" title="CSS" />
      </div>
    </div>

    {/* Power BI Project */}
    <div className="bg-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition">
      <h3 className="text-xl font-semibold mb-3">
        Call Centre Analytics Dashboard
      </h3>

      <p className="text-gray-600 mb-6">
        Built interactive Power BI dashboards to analyze customer retention,
        operational KPIs, and performance metrics using data visualization
        techniques.
      </p>

      {/* Tech Icons */}
      <div className="flex gap-4 text-2xl">
        <FaPython className="text-blue-600" title="Python" />
        <FaJsSquare className="text-yellow-500" title="JavaScript" />
      </div>
    </div>

  </div>
</section>


      
      {/* ================= CONTACT ================= */}
<section
  id="contact"
  className="py-24 px-8 bg-gradient-to-r from-indigo-300 to-purple-400 text-center"
>
  <h2 className="text-3xl font-bold text-purple mb-6">
    Contact Me
  </h2>

  <p className="text-white mb-6">
    📧 yasaswinireddykotha@gmail.com
  </p>

  <div className="flex justify-center gap-8 mt-4 text-white text-3xl">
    <a
      href="https://github.com/yasaswinireddy119"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:scale-110 transition"
    >
      <FaGithub />
    </a>

    <a
      href="https://www.linkedin.com/in/yasaswini-reddy-78a297303?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:scale-110 transition"
    >
      <FaLinkedin />
    </a>
  </div>
</section>
</>
  );
}

export default App;
