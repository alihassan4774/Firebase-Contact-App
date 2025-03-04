import { useState } from "react";


const useDisclouse = () => {
    const [isOpen, setIsOpen] = useState(false);
    
      const onOpen = () => {
        setIsOpen(true);
      };
    
      const onClose = () => {
        setIsOpen(false);
      };
  return (
{onClose, isOpen, onOpen}
  )
}

export default useDisclouse