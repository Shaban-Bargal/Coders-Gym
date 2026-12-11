import { motion } from "framer-motion";
import { RiHeartAddLine } from "react-icons/ri";
import { FaArrowRight } from "react-icons/fa";
import { FaCrown } from "react-icons/fa6";
import { CgGym } from "react-icons/cg";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

const plans = [
  {
    id: "basic",
    icon: <RiHeartAddLine />,
    iconClass: "text-3xl text-secondary",
    cardClass: "text-white p-5 space-y-5 bg-[#656565]",
    name: "BASIC PLAN",
    price: "$ 25",
    features: [
      "2 hours of exercises",
      "Free consultation with coaches",
      " Access to The Community",
    ],
    delay: 0.4,
  },
  {
    id: "premium",
    icon: <FaCrown />,
    iconClass: "text-3xl text-white",
    cardClass:
      "text-white p-5 space-y-5 bg-gradient-to-t from-orange-300 via-orange-400 to-orange-500 scale-100 md:scale-110",
    name: "PREMIUM PLAN",
    price: "$ 50",
    features: [
      "5 hours of exercises",
      "Free consultation with coaches",
      "Access to minibar",
    ],
    delay: 0.5,
  },
  {
    id: "pro",
    icon: <CgGym />,
    iconClass: "text-3xl text-secondary",
    cardClass: "text-white p-5 space-y-5 bg-[#656565]",
    name: "PRO PLAN",
    price: "$ 35",
    features: [
      "4 hours of exercises",
      "Consultation with a private coach",
      "Free fitness merchandise",
    ],
    delay: 0.6,
  },
];

const Pricing = () => (
  <div className="container bg-gradient-to-t from-transparent via-orange-200 to-transparent mb-20 py-8 md:py-24">
    <div className="flex justify-center items-center uppercase  text-3xl px-3 md:text-5xl md:px-0 font-bold pb-7 text-center md:text-left">
      <motion.p
        initial={{ opacity: 0, x: 150 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        Ready to Start <span className="text-secondary">Your Journey</span> now
        with us
      </motion.p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 pt-14 gap-10 px-12 md:px-0 lg:px-48">
      {plans.map((plan) => (
        <motion.div
          key={plan.id}
          initial={{ opacity: 0, x: 150 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: plan.delay }}
          className={plan.cardClass}
        >
          <div className={plan.iconClass}>{plan.icon}</div>
          <p className="font-bold text-lg">{plan.name}</p>
          <p className="font-bold text-5xl">{plan.price}</p>

          <div className="flex flex-col gap-2 py-4">
            {plan.features.map((feature) => (
              <div key={feature} className="flex items-center gap-2">
                <span>
                  <IoMdCheckmarkCircleOutline />
                </span>
                {feature}
              </div>
            ))}
          </div>

          <p className="flex items-center gap-2 pb-4">
            See more benefits{" "}
            <span>
              <FaArrowRight />
            </span>
          </p>

          <div>
            <button className="bg-white text-black font-bold p-2 w-full">
              Join Now
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default Pricing;
