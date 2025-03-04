import { ErrorMessage, Field, Form, Formik } from "formik";
import Model from "./Model";
import { db } from "../Config/firebase";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import * as Yup from "yup"

const ContactSchemaValidation = Yup.object().shape({
  name:Yup.string().required("Name is compulsary"),
  email:Yup.string().email("Invalid Email").required("Email is compulsary")
})

const AddandUpdateContact = ({ isOpen, onClose, isUpdate, contact }) => {
  const AddContact = async (contact) => {
    try {
      const contactRef = collection(db, "contacts");
      await addDoc(contactRef, contact);
      onClose()
       toast.success("Contact Added Successfully! ");
    } catch (error) {
      console.log(error);
    }
  };

  const UpdateContact = async (contact, id) => {
    try {
      const contactRef = doc(db, "contacts", id);
      await updateDoc(contactRef, contact);
      onClose()
       toast.success("Contact Updated Successfully! ");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Model isOpen={isOpen} onClose={onClose}>
        <Formik
        validationSchema={ContactSchemaValidation}
          initialValues={
            isUpdate
              ? {
                  name: contact.name,
                  email: contact.email,
                }
              : {
                  name: "",
                  email: "",
                }
          }
          onSubmit={(value) => {
            console.log(value);
            isUpdate ? UpdateContact(value , contact.id) : AddContact(value);
          }}
        >
          <Form className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="name">Name</label>
              <Field name="name" className="border h-10 " />
              <div className="text-red-500 px-2 text-xs">
                <ErrorMessage name="name" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email">Email</label>
              <Field name="email" className="border h-10 " />
              <div className="text-red-500 px-2 text-xs">
                <ErrorMessage name="email" />
              </div>
            </div>
            <div className="flex justify-end">
              <button className="bg-orange-500  px-3 py-1.5  border ">
                {isUpdate ? "Update" : "Add"} Contact
              </button>
            </div>
          </Form>
        </Formik>
      </Model>
    </div>
  );
};

export default AddandUpdateContact;
