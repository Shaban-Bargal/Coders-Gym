import { motion } from "framer-motion";
import aboutBanner from "../assets/about-banner.png";
import coachAvatar from "../assets/coach-avatar.jpg";

const About = () => (
  <div>
    <div className="container">
      <div className="grid cols-1 md:grid-cols-2 px-4 md:px-22 items-center md:pt-0 pt-20">
        <div className="rounded-2xl bg-gradient-to-r from-secondary to-transparent inline-block mb-6 md:mb-0 pt-6 md:pt-14 px-4 md:px-10">
          <motion.img
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-[330px] md:max-w-[600px]  rounded-2xl"
            src={aboutBanner}
            alt="About"
          />
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="uppercase font-semibold text-lg text-primary md:text-2xl md:mt-6 mb-4">
            <motion.span
              initial={{ opacity: 0, x: 150 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="border-2 border-primary py-2 px-4 rounded-md inline-block"
            >
              About Us
            </motion.span>
          </h3>

          <motion.h2
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-bold text-4xl md:text-6xl"
          >
            Welcome To Our Fitness Gym
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-gray-500 mt-6"
          >
            Coders Gym is built around free weights, machines and coached
            classes. New or experienced, you get a plan that matches your level
            and someone to check your form.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-gray-500"
          >
            The equipment is kept in working order, the coaches are on the floor
            during sessions, and every plan lists exactly what is included.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: 150 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex mt-6 items-start gap-4 flex-col md:flex-row md:gap-16 md:items-center"
          >
            <div className="flex items-center gap-4">
              <img className="rounded-full" src={coachAvatar} alt="" />
              <div>
                <p className="font-bold text-lg">Denis Robinson</p>
                <p className="text-gray-500">Our Coach</p>
              </div>
            </div>

            <div>
              <button className="primary-btn uppercase mr-10">
                explore more
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </div>
);

export default About;
