import { deleteDoc, doc } from "firebase/firestore";
import { FaRegUserCircle } from "react-icons/fa";
import { IoMdTrash } from "react-icons/io";
import { RiEditCircleLine } from "react-icons/ri";
import { db } from "../Config/firebase";
import AddandUpdateContact from "./AddandUpdateContact";
import useDisclouse from "../Hooks/useDisclouse";
import { toast } from "react-toastify";

const ContactCard = ({ contact }) => {
  const { onClose, onOpen, isOpen } = useDisclouse();
  const DeleteContact = async (id) => {
    try {
      await deleteDoc(doc(db, "contacts", id));
      toast.success("Contact Delete Successfully! ");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      key={contact.id}
      className="bg-yellow-200 p-2 rounded-lg  flex justify-between items-center"
    >
      <div className="flex gap-1">
        <FaRegUserCircle className="text-4xl text-orange-400" />

        <div className="">
          <h2 className="font-medium">{contact.name}</h2>
          <p className="text-sm">{contact.email}</p>
        </div>
      </div>
      <div className="flex text-3xl">
        <RiEditCircleLine onClick={onOpen} className="cursor-pointer" />
        <IoMdTrash
          // onClick={() => DeleteContact(contact.id)}
          onClick={() => DeleteContact(contact.id)}
          className="cursor-pointer text-purple-700"
        />
      </div>
      <AddandUpdateContact
        contact={contact}
        isUpdate
        isOpen={isOpen}
        onClose={onClose}
      />
    </div>
  );
};

export default ContactCard;
