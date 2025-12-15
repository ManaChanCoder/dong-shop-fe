// icons
import type { ReactNode } from "react";
import { IoMdClose } from "react-icons/io";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50 z-50"
      onClick={onClose} // click outside to close
    >
      <div
        className="bg-white rounded-lg shadow-lg p-6 w-auto relative"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">{title}</h2>
          <IoMdClose size={25} onClick={onClose} />
        </div>

        <div className="my-4">{children}</div>
        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 bg-(--submit-btn) text-white rounded cursor-pointer"
            onClick={onClose}
          >
            Save
          </button>
          <button
            className="px-4 py-2 bg-red-500 text-white rounded cursor-pointer"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
