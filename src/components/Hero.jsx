import { useNavigate } from "react-router-dom";
import { FaDownload } from "react-icons/fa";
function Hero() {
  const navigate = useNavigate();

  return (
      <div id="/" className="flex flex-col justify-center items-center text-center px-4 min-h-screen">

      {/* Name */}
      <h1 className="text-4xl md:text-6xl font-bold mb-4 hover:transition-transform duration-300 hover:scale-105">
        Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 ">Siva Bala</span> 👋
      </h1>
      <h5 className="text-2xl mb-4">Junior Software Engineer | React JS & Spring Boot Developer</h5>

      {/* About (2 lines) */}
      <p className="text-lg md:text-xl text-gray-400 mb-6 max-w-xl">
        I build scalable and responsive web applications using React JS and Tailwind CSS, with hands-on experience in Spring Boot backend development. 
Skilled in REST API integration, reusable component design, and modern frontend architecture. 
Worked on real-world projects including ERP systems, eCommerce platforms, 
and business websites using Magento and WordPress.
      </p>

      {/* Buttons */}
      <div className="flex gap-4">

        <button
  onClick={() => navigate("/contact")}
  className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
>
  Contact Me
</button>

       <a href="/sivabala_resume_01.pdf" target="_blank" >
  <button className="px-6 py-2 border rounded flex items-center gap-2 hover:bg-pink-500 transition">
    <FaDownload /> Resume
  </button>
</a>

      </div>

    </div>
  );
}

export default Hero;