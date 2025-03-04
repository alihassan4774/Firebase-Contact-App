import { createPortal } from "react-dom";
import { AiOutlineClose } from "react-icons/ai";

const Model = ({ onClose, isOpen, children }) => {
  return  createPortal(
    <>
      {isOpen && (
        <div   className=" grid place-items-center backdrop-blur h-screen w-screen absolute top-0 z-40">
          <div className="m-auto relative z-50 min-h-[200px] min-w-[80%] bg-white">
            <div className="flex justify-end p-1" >
              <AiOutlineClose onClick={onClose} className="text-2xl" />
            </div>
            {children}
          </div>
         
        </div>
      )}
    </>
  , document.getElementById("model-root") );
};

export default Model;
