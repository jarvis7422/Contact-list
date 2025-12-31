function ContactCard({ contact, deleteContact, showPhone }) {
  return (
    <div className="card">
      <h3>{contact.name}</h3>

      {showPhone && <p>📞 {contact.phone}</p>}

      <button onClick={() => deleteContact(contact.id)}>
        Delete
      </button>
    </div>
  );
}

export default ContactCard;
