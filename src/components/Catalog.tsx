import { motion } from "motion/react";

const Catalog = () => {
  return (
    <div className="max-sm:p-5 p-10 mt-20">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          type: "spring",
          duration: 0.5,
          stiffness: 100,
          damping: 12,
        }}
        className="max-sm:text-left max-sm:text-3xl text-4xl font-semibold text-center capitalize mb-3"
      >
        contact us and get-e-catalog & shop price
      </motion.h1>
      <motion.span
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          type: "spring",
          duration: 0.5,
          stiffness: 100,
          damping: 12,
        }}
        className="max-sm:text-left block opacity-75 text-center"
      >
        Just leave your email or phone number in the ocntact form so we can send
        you a free quote for our wide range of designs!
      </motion.span>

      <form action="#" className="mt-15">
        <div className="flex max-sm:flex-col flex-row gap-5">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              type: "spring",
              duration: 0.5,
              stiffness: 100,
              damping: 12,
            }}
            className="max-sm:w-full w-1/2 flex flex-col gap-5"
          >
            <input
              type="text"
              placeholder="* Name"
              className="border px-5 py-3 border-blue-100"
            />
            <input
              type="text"
              placeholder="* Phone number"
              className="border px-5 py-3 border-blue-100"
            />
          </motion.div>
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              type: "spring",
              duration: 0.5,
              stiffness: 100,
              damping: 12,
            }}
            className="max-sm:w-full w-1/2 flex flex-col gap-5"
          >
            <input
              type="text"
              placeholder="* Email"
              className="border px-5 py-3 border-blue-100"
            />
            <input
              type="text"
              placeholder="* Company"
              className="border px-5 py-3 border-blue-100"
            />
          </motion.div>
        </div>
        <motion.textarea
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            type: "spring",
            duration: 0.8,
            stiffness: 100,
            damping: 12,
          }}
          name=""
          id=""
          className="w-full my-5 border px-5 py-3 border-blue-100"
          rows={5}
          placeholder="* Content"
        ></motion.textarea>
        <div className="flex justify-center">
          <motion.button
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              type: "spring",
              duration: 0.5,
              stiffness: 100,
              damping: 12,
            }}
            className="px-10 cursor-pointer hover:scale-95 duration-75 py-3 uppercase rounded-sm bg-(--submit-btn) text-white"
          >
            Send Inquiry Now
          </motion.button>
        </div>
      </form>
    </div>
  );
};

export default Catalog;
