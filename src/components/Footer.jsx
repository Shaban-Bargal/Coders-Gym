import { FaDumbbell, FaFacebook, FaLinkedin } from "react-icons/fa";
import { IoLocation } from "react-icons/io5";
import { BsInstagram } from "react-icons/bs";

const footerColumns = [
  {
    title: "Important Links",
    links: [
      { label: "Home", href: "/Coders-Gym/" },
      { label: "About", href: "#" },
      { label: "Services", href: "#" },
      { label: "Login", href: "#" },
    ],
  },
  {
    title: "Company Links",
    links: [
      { label: "Our Services", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Home", href: "/Coders-Gym/" },
      { label: "About", href: "#" },
      { label: "Services", href: "#" },
      { label: "Login", href: "#" },
    ],
  },
];

const Footer = () => (
  <div className="bg-gradient-to-r from-gray-900 to-gray-950 rounded-t-xl">
    <div className="container">
      <div className="grid md:grid-cols-4 md:gap-4 py-5 border-t-2 border-gray-300/10 ">
        <div className="space-y-6 py-8 px-4">
          <div className="text-2xl flex items-center gap-2 font-playfair font-bold uppercase">
            <div className="text-white">
              <FaDumbbell />
            </div>
            <p className="text-white">Coders</p>
            <p className="text-primary">Gym</p>
          </div>

          <div className="text-white">
            <p>
              A gym landing page built with React, Tailwind CSS and Framer
              Motion. A front-end portfolio project by Shaban Bargal.
            </p>
          </div>

          <div className="text-white flex gap-5 text-3xl">
            <IoLocation />
            <BsInstagram />
            <FaFacebook />
            <FaLinkedin />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 md:col-span-3 md:ml-14 px-1">
          {footerColumns.map((column) => (
            <div key={column.title} className="text-white py-8 px-4">
              <h1 className="sm:text-xl font-bold sm:text-left mb-5">
                {column.title}
              </h1>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <span className="block text-center  border-t-2 border-gray-300/10" />
        <div className="text-center py-3 text-gray-500 text-sm">
          © 2026 Coders Gym
        </div>
      </div>
    </div>
  </div>
);

export default Footer;
