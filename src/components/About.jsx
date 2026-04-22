function About() {
  return (
    <div id="about" className="min-h-screen flex justify-center items-center px-4">

      {/* Gradient Border */}
      <div className="p-[2px] rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 shadow-[0_0_30px_rgba(168,85,247,0.4)]">

        {/* Inner Box */}
        <div className="bg-gray-900 rounded-2xl p-10 max-w-2xl">

          {/* Heading */}
          <h2 className="text-3xl font-bold mb-6 text-white text-center">
            About Me
          </h2>

          {/* Highlight Line */}
         <p className="text-blue-400 text-center mb-6">
  1+ Year Experience • Java • Spring Boot • React
</p>

          {/* Content */}
          <div className="space-y-4 text-gray-300 leading-relaxed text-center">

             <p>
  I'm a <span className="text-white font-medium">Junior Software Engineer</span> with 1+ year of experience 
    building scalable and responsible web application using <span className="text-white font-medium">React js & Tailwind CSS3</span>.
  </p>

  <p>
    I develop REST APIs, work with databases like <span className="text-white font-medium">MySQL & PostgreSQL</span>, 
    and build modern user interfaces using <span className="text-white font-medium">React</span>.
  </p>

  <p>
    I enjoy solving real-world problems and continuously improving my skills to build efficient and scalable applications.
  </p>


          </div>

          {/* Skills Tags */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">

            <span className="px-3 py-1 border rounded-full text-sm bg-pink-500 transition hover:scale-105">Java</span>
            <span className="px-3 py-1 border rounded-full text-sm bg-purple-500 transition hover:scale-105">Spring Boot</span>
            <span className="px-3 py-1 border rounded-full text-sm bg-blue-500 transition hover:scale-105">React</span>
            <span className="px-3 py-1 border rounded-full text-sm bg-pink-500 transition hover:scale-105">Tailwind CSS</span>
            <span className="px-3 py-1 border rounded-full text-sm bg-purple-500 transition hover:scale-105">MySQL</span>
            <span className="px-3 py-1 border rounded-full text-sm bg-blue-500 transition hover:scale-105">PostgreSQL</span>

          </div>

        </div>
      </div>

    </div>
  );
}

export default About;