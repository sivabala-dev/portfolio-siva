function Projects() {
  return (
    <div id="projects" className="min-h-screen px-6 py-20">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Projects
      </h2>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* Project 1 */}
        <div className="p-[2px] rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:scale-105 transition-transform duration-300">
          <div className="bg-gray-900 rounded-xl p-6 h-full">

            <h3 className="text-xl font-semibold mb-3 text-white">
              Daily Books(ERP System)
            </h3>

            <p className="text-gray-400 mb-4">
                Developed the HRM module for DailyBooks (ERP), building scalable Spring Boot REST APIs for Employee, Department, and Attendance management with MySQL integration. Engineered the frontend using React.js, ensuring seamless API consumption and real-time data synchronization across all modules. Conducted rigorous testing with Postman to optimize endpoint performance and deliver a robust, full-stack user experience.
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 border rounded-full text-sm bg-pink-500 text-white hover:transition-transform duration-300 hover:scale-105">Java </span>
              <span className="px-3 py-1 border rounded-full text-sm bg-purple-500 text-white hover:transition-transform duration-300 hover:scale-105">Spring Boot</span>
              <span className="px-3 py-1 border rounded-full text-sm bg-blue-500 text-white hover:transition-transform duration-300 hover:scale-105">MySQL</span>
              <span className="px-3 py-1 border rounded-full text-sm bg-pink-500 text-white hover:transition-transform duration-300 hover:scale-105">React</span>
              <span className="px-3 py-1 border rounded-full text-sm bg-purple-500 text-white hover:transition-transform duration-300 hover:scale-105">Tailwind CSS</span>
              <span className="px-3 py-1 border rounded-full text-sm bg-blue-500 text-white hover:transition-transform duration-300 hover:scale-105">REST API</span>

            </div>

          </div>
        </div>

        <div className="p-[2px] rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:scale-105 transition-transform duration-300">
          <div className="bg-gray-900 rounded-xl p-6 h-full">

            <h3 className="text-xl font-semibold mb-3 text-white">
              Expense Tracker Dashboard (React Frontend)
            </h3>

            <p className="text-gray-400 mb-4">
              A modern Expense Tracker dashboard built using React and Tailwind CSS. The application provides an interactive user interface to manage financial data, including income, expenses, and transaction history. It features dynamic charts, modal-based transaction forms, and multi-page navigation using React Router. The project focuses on clean UI/UX design and component-based architecture.
            </p>

            <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 border rounded-full text-sm bg-pink-500 text-white hover:transition-transform duration-300 hover:scale-105">React.js</span>
                <span className="px-3 py-1 border rounded-full text-sm bg-purple-500 text-white hover:transition-transform duration-300 hover:scale-105">Tailwind CSS</span>
              
            </div>

          </div>
        </div>


        {/* Project 2 */}
        <div className="p-[2px] rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:scale-105 transition-transform duration-300">
          <div className="bg-gray-900 rounded-xl p-6 h-full">

            <h3 className="text-xl font-semibold mb-3 text-white">
              Meal Subscription Platform
            </h3>

            <p className="text-gray-400 mb-4">
                Built a custom Magento 2 module for a specialized e-commerce meal subscription platform, tailoring functionalities to meet specific business requirements. Executed extensive theme customizations and UI updates to enhance the visual appeal and user journey. Focused on delivering a seamless, high-performance shopping experience through precise backend logic and responsive frontend design.
            </p>

            <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 border rounded-full text-sm bg-pink-500 text-white hover:transition-transform duration-300 hover:scale-105">Magento 2</span>
                <span className="px-3 py-1 border rounded-full text-sm bg-purple-500 text-white hover:transition-transform duration-300 hover:scale-105">E-commerce</span>
                <span className="px-3 py-1 border rounded-full text-sm bg-blue-500 text-white hover:transition-transform duration-300 hover:scale-105">MySQL</span>
                <span className="px-3 py-1 border rounded-full text-sm bg-pink-500 text-white hover:transition-transform duration-300 hover:scale-105">Custom Theme/Module</span>
              
                
            </div>

          </div>
        </div>

        {/* Project 3 */}
        <div className="p-[2px] rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:scale-105 transition-transform duration-300">
          <div className="bg-gray-900 rounded-xl p-6 h-full">

            <h3 className="text-xl font-semibold mb-3 text-white">
              WordPress Business Website
            </h3>

            <p className="text-gray-400 mb-4">
              Developed and customized professional business websites, including NexGenNeural and Rippler, by architecting custom layouts, headers, footers, and site structures. Focused on delivering high-performance, responsive designs that align with brand identity and improve user engagement. Managed the end-to-end development lifecycle, from initial wireframing to final deployment and site optimization.
            </p>

            <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 border rounded-full text-sm bg-pink-500 text-white hover:transition-transform duration-300 hover:scale-105">WordPress</span>
                <span className="px-3 py-1 border rounded-full text-sm bg-purple-500 text-white hover:transition-transform duration-300 hover:scale-105">Elementor</span>
                <span className="px-3 py-1 border rounded-full text-sm bg-blue-500 text-white hover:transition-transform duration-300 hover:scale-105">Plugin</span>
                <span className="px-3 py-1 border rounded-full text-sm bg-pink-500 text-white hover:transition-transform duration-300 hover:scale-105">Custom Code</span>
            </div>

          </div>
        </div>


         <div className="p-[2px] rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:scale-105 transition-transform duration-300">
          <div className="bg-gray-900 rounded-xl p-6 h-full">

            <h3 className="text-xl font-semibold mb-3 text-white">
              Personal Portfolio Website
            </h3>

            <p className="text-gray-400 mb-4">
                Designed and developed a professional responsive portfolio to showcase technical projects and skills using React.js and Tailwind CSS.
            </p>

            <div className="flex flex-wrap gap-2 ">
                <span className="px-3 py-1 border rounded-full text-sm bg-pink-500 text-white hover:transition-transform duration-300 hover:scale-105">React.js</span>
                <span className="px-3 py-1 border rounded-full text-sm bg-purple-500 text-white hover:transition-transform duration-300 hover:scale-105">Tailwind CSS</span>
              
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default Projects;