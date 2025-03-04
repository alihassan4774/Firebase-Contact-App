import Navbar from "./Components/Navbar";
import { MdOutlineSearch } from "react-icons/md";
import { FaCirclePlus } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "./Config/firebase";
import ContactCard from "./Components/ContactCard";
import AddandUpdateContact from "./Components/AddandUpdateContact";
import useDisclouse from "./Hooks/useDisclouse";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NotFoundContact from "./Components/NotFoundContact";

const App = () => {
  const [contacts, setContacts] = useState([]);
  const { onClose, onOpen, isOpen } = useDisclouse();

  useEffect(() => {
    const getContacts = async () => {
      try {
        const contactsRef = collection(db, "contacts");
        onSnapshot(contactsRef, (snapshot) => {
          const contactList = snapshot.docs.map((docs) => {
            return {
              id: docs.id,
              ...docs.data(),
            };
          });
          setContacts(contactList);
          return contactList;
        });
      } catch (error) {
        console.log(error);
      }
    };
    getContacts();
  }, []);

  const FilterContacts = (e) => {
    const value = e.target.value;
      
    const contactsRef = collection(db, "contacts");
    onSnapshot(contactsRef, (snapshot) => {
      const contactList = snapshot.docs.map((docs) => {
        return {
          id: docs.id,
          ...docs.data(),
        };
      });

      const filteredContact = contactList.filter((contact)=>
      contact.name.toLowerCase().includes(value.toLowerCase()))

      setContacts(filteredContact);
      return filteredContact;
    });
  };
  return (
    <>
      <div className="max-w-[370px] mx-auto px-4">
        <Navbar />
        <div className=" relative flex gap-2 items-center">
          <MdOutlineSearch className="text-white text-3xl ml-1  absolute" />
          <input
          onChange={FilterContacts}
            type="text"
            className="border pl-10 text-white flex-grow border-white h-[40px] rounded-md "
            placeholder="Search"
          />
          <FaCirclePlus
            onClick={onOpen}
            className="text-white   cursor-pointer  text-5xl"
          />
        </div>

        <div className="mt-4 flex flex-col gap-3">
          { contacts.length <=0 ? <NotFoundContact />:contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      </div>

      <AddandUpdateContact onClose={onClose} isOpen={isOpen} />
      <ToastContainer position="bottom-center" />
    </>
  );
};

export default App;
