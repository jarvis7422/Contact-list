import ContactCard from "./ContactCard";

function ContactList({ contacts, deleteContact, showPhone }) {
  return (
    <div>
      {contacts.map(contact => (
        <ContactCard
          key={contact.id}
          contact={contact}
          deleteContact={deleteContact}
          showPhone={showPhone}
        />
      ))}
    </div>
  );
}

export default ContactList;
