// app/components/Contact.tsx
import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import { Socials } from "./hero";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container flex flex-col items-center px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Get In Touch</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of your vision. Feel free to reach out to me.
        </p>

        {/* Contact Information */}
        <div className="flex justify-center gap-8">
          <div className="flex text-gray-700">
            <FiMail className="h-6 w-6 mr-3" />
            <a
              href="mailto:sawajiharsh@gmail.com"
              className="hover:text-blue-600"
            >
              sawajiharsh@gmail.com
            </a>
          </div>
          <div className="flex text-gray-700">
            <FiPhone className="h-6 w-6 mr-3" />
            <a href="tel:+919823134347" className="hover:text-blue-600">
              +91-9823134347
            </a>
          </div>
        </div>
        <Socials />
      </div>
    </section>
  );
};

export default Contact;
