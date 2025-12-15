// images
import { useState } from "react";
import WebLogo from "../../assets/logo.png";

// modal
import Modal from "../Modal";
import { motion } from "motion/react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="py-2 px-10 flex justify-between items-center">
      <div className="flex gap-3 items-center">
        <motion.img
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            duration: 0.3,
            stiffness: 100,
            damping: 12,
          }}
          src={WebLogo}
          alt="Website logo"
          className="select-none"
        />

        <motion.span
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            duration: 0.3,
            stiffness: 150,
            damping: 50,
            mass: 1,
          }}
          className="max-sm:font-semibold max-sm:text-lg text-2xl tracking-wide"
        >
          Glass Alluminum & Iron Fabrication
        </motion.span>
      </div>

      <motion.button
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          type: "spring",
          duration: 0.3,
          stiffness: 100,
          damping: 12,
        }}
        onClick={() => setIsOpen(true)}
        className="max-sm:w-28 max-sm:h-10 max-sm:text-sm bg-(--nav-btn) cursor-pointer hover:scale-95 duration-75 text-white uppercase tracking-wide w-32 h-11 rounded-md"
      >
        inquiry
      </motion.button>

      <Modal isOpen={isOpen} title="Inquiry" onClose={() => setIsOpen(!isOpen)}>
        <form
          action="#"
          className="max-sm:mt-4 mt-15 max-sm:w-95 max-sm:h-95 w-200"
        >
          <div className="flex max-sm:flex-col flex-row gap-5">
            <div className="max-sm:w-full w-1/2 flex flex-col gap-5">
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
            </div>
            <div className="max-sm:w-full w-1/2 flex flex-col gap-5">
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
            </div>
          </div>
          <textarea
            name=""
            id=""
            className="w-full my-5 border px-5 py-3 border-blue-100"
            rows={3}
            placeholder="* Content"
          ></textarea>
        </form>
      </Modal>
    </div>
  );
};

export default Navbar;
