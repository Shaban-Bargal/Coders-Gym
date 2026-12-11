import { useState } from "react";
import { CiDumbbell, CiSearch } from "react-icons/ci";
import { PiShoppingCartThin } from "react-icons/pi";
import { MdMenu } from "react-icons/md";
import { navLinks } from "../data/navLinks";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav>
        <div className="container flex justify-between items-center">
          <div className="text-2xl flex items-center gap-2 font-bold py-8 uppercase mx-2 md:mx-0">
            <CiDumbbell />
            <p className="font-playfair text-">Coders</p>
            <p className="text-secondary font-playfair md:mr-2">Gym</p>
          </div>

          <div className="hidden md:block">
            <ul className="flex items-center gap-6 text-gray-600">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.link}
                    className="inline-block py-1 px-3 hover:text-primary font-semibold"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-4 mr-5">
            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300 ml-5">
              <CiSearch />
            </button>
            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
              <PiShoppingCartThin />
            </button>
            <button className="hover:bg-primary font-semibold hover:text-white rounded-md border-2 border-primary px-6 py-2 duration-300 hidden lg:block text-primary">
              Login
            </button>
          </div>

          <div
            className="text-4xl md:hidden mr-3 md:m-0"
            onClick={() => setOpen(!open)}
          >
            <MdMenu />
          </div>
        </div>
      </nav>

      <MobileMenu open={open} />
    </>
  );
};

export default Navbar;
