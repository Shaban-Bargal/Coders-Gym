import { motion } from "framer-motion";
import { GrYoga } from "react-icons/gr";
import { FaDumbbell } from "react-icons/fa";
import { GiGymBag } from "react-icons/gi";
import { fadeInRight } from "../utils/variants";

const services = [
  {
    id: 1,
    title: "Yoga Equipments",
    desc: "Mats, blocks and straps for yoga and mobility work, kept ready for class.",
    icon: <GrYoga />,
    delay: 0.3,
  },
  {
    id: 2,
    title: "Muscles Equipments",
    desc: "Dumbbells, barbells and benches for strength training, from warm-up sets to heavy lifts.",
    icon: <FaDumbbell />,
    delay: 0.6,
  },
  {
    id: 3,
    title: "Fitness Equipments",
    desc: "Treadmills, bikes and rowers for cardio, set up for steady sessions and intervals.",
    icon: <GiGymBag />,
    delay: 0.9,
  },
];

const Services = () => (
  <>
    <div className="container py-14 md:py-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 font-playfair">
        <div className="space-y-4 p-6">
          <h1 className="text-3xl md:text-4xl font-bold">What we offer for you</h1>
          <p className="text-gray-500">
            Three areas of the floor, each stocked for a different kind of
            session.
          </p>
        </div>

        {services.map((service) => (
          <motion.div
            key={service.id}
            initial="hidden"
            whileInView="visible"
            variants={fadeInRight(service.delay)}
            className="space-y-4 p-6 bg-gray-100 hover:bg-white rounded-xl shadow-md hover:shadow-2xl duration-400 mx-4 md:mx-0"
          >
            <div className="text-4xl">{service.icon}</div>
            <p className="text-2xl font-semibold">{service.title}</p>
            <p className="text-gray-500">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </>
);

export default Services;
