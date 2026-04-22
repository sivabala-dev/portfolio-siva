function Contact() {
  return (
    <div id="contact" className="min-h-screen flex justify-center items-center px-4">

      {/* Gradient Border */}
      <div className="p-[2px] rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 w-full max-w-4xl">

        {/* Inner Box */}
        <div className="bg-gray-900 rounded-2xl p-8 flex flex-col md:flex-row gap-8">

          {/* LEFT SIDE - IMAGE */}
          <div className="md:w-1/2 flex justify-center items-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
              alt="contact"
              className="w-64 hover:transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* RIGHT SIDE - FORM */}
          <div className="md:w-1/2">

            <h2 className="text-2xl font-bold mb-4">
              Contact Me
            </h2>

            <div className="space-y-4 text-gray-300 mb-6">

            {/* Email */}
            <a
              href="mailto:sivanalarajendran2003@gmail.com"
              className="block hover:text-blue-400 transition"
            >
              📧 sivanalarajendran2003@gmail.com
            </a>
            {/* Phone */}
            <a
              href="tel:7094603752" 
              className="block hover:text-pink-400 transition"
            >
              📞 +91 7094603752
            </a>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/sivabala-rajendran-b0755925a"
              target="_blank"
              className="block hover:text-purple-400 transition"
            >
              🔗 linkedin.com/in/sivabala-rajendran
            </a>
                {/* WhatsApp */}
            <a
              href="https://wa.me/917094603752"
              target="_blank"
              className="block hover:text-green-400 transition"
            >
              💬 wa.me/917094603752
            </a>
            <a
              href="https://github.com/sivabala-dev"
              target="_blank"
              className="block hover:text-orange-400 transition"
            >
             🐙 github.com/sivabala-dev 
            </a>

            
          </div>

          </div>

        </div>
      </div>

    </div>
  );
}

export default Contact;