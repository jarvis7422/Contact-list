import { useState } from "react";
import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import EmptyContacts from "./components/EmptyContacts";

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [showPhone, setShowPhone] = useState(true);

  function addContact() {
    if (!name || !phone) return;
    setContacts([
      ...contacts,
      { id: Date.now(), name, phone }
    ]);
    setName("");
    setPhone("");
  }

  function deleteContact(id) {
    setContacts(contacts.filter(c => c.id !== id));
  }

  return (
    <div className="app">
      <Header title="📇 Contact List" />

      <ContactForm
        name={name}
        phone={phone}
        setName={setName}
        setPhone={setPhone}
        addContact={addContact}
      />

      <button onClick={() => setShowPhone(!showPhone)}>
        Toggle Phone Numbers
      </button>

      {contacts.length === 0 ? (
        <EmptyContacts />
      ) : (
        <ContactList
          contacts={contacts}
          deleteContact={deleteContact}
          showPhone={showPhone}
        />
      )}
    </div>
  );
}

export default App;

