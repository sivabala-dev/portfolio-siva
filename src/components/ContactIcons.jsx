import { FaEnvelope, FaPhone, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";

function ContactIcons() {
  return (
    <div className="fixed top-20 left-5 flex flex-col gap-4 z-50">

      {/* Email */}
      <a
        href="mailto:sivanalarajendran2003@gmail.com"
        className="p-3 bg-gray-800 rounded-full hover:bg-blue-500 transition text-white"
      >
        <FaEnvelope />
      </a>

      {/* Phone */}
      <a
        href="tel:7094603752" 
        className="p-3 bg-gray-800 rounded-full hover:bg-pink-500 transition text-white"
      >
        <FaPhone />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/917094603752"
        target="_blank"
        className="p-3 bg-gray-800 rounded-full hover:bg-green-600 transition text-white"
      >
        <FaWhatsapp />
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/sivabala-rajendran-b0755925a"
        target="_blank"
        className="p-3 bg-gray-800 rounded-full hover:bg-purple-600 transition text-white"
      >
        <FaLinkedin />
      </a>

      <a
      href="https://github.com/sivabala-dev"
      target="_blank"
      className="p-3 bg-gray-800 rounded-full hover:bg-purple-600 transition text-white"
      >
        <FaGithub />
      </a>

    </div>
  );
}

export default ContactIcons;