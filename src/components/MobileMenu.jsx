import { AnimatePresence, motion } from "framer-motion";

const MobileMenu = ({ open }) => (
  <AnimatePresence mode="wait">
    {open && (
      <motion.div
        className="absolute top-20 left-0 w-full z-10"
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -100 }}
      >
        <div className="text-xl font-semibold uppercase bg-primary text-white py-10 m-6 rounded-3xl">
          <ul className="flex flex-col justify-center items-center gap-5">
            <li>Home</li>
            <li>About</li>
            <li>Service</li>
            <li>Contact</li>
          </ul>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default MobileMenu;
