import Input from "./Input";
import Button from "./Button";

function ContactForm({ name, phone, setName, setPhone, addContact }) {
  return (
    <div>
      <Input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Name"
      />
      <Input
        value={phone}
        onChange={e => setPhone(e.target.value)}
        placeholder="Phone"
      />
      <Button text="Add Contact" onClick={addContact} />
    </div>
  );
}

export default ContactForm;
