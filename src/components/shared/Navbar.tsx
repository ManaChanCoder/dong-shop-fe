// images
import { useState } from "react";
import WebLogo from "../../assets/logo.png";

// modal
import Modal from "../Modall";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="py-2 px-10 flex justify-between items-center">
      <div className="flex gap-3 items-center">
        <img src={WebLogo} alt="Website logo" className="select-none" />

        <span className="max-sm:font-semibold max-sm:text-[1.2rem] text-2xl tracking-wide">
          Glass Alluminum & Iron Fabrication
        </span>
      </div>

      <button
        onClick={() => setIsOpen(true)}
        className="bg-(--nav-btn) cursor-pointer hover:scale-95 duration-75 text-white uppercase tracking-wide w-32 h-11 rounded-md"
      >
        inquiry
      </button>

      <Modal isOpen={isOpen} title="Inquiry" onClose={() => setIsOpen(!isOpen)}>
        <form action="#" className="mt-15 max-sm:w-95 max-sm:h-95 w-200">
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
