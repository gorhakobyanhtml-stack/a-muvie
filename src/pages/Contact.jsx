import { useState } from "react";

const CONTACT = {
  email: "info@a-muvie.am",
  phone: "+374 00 000 000",
  address: "Yerevan, Armenia",
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Name Surname";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "E-mail";
    if (form.message.trim().length < 10) err.message = "Message";
    return err;
  };

  const submit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;
    console.log("Contact form:", form);
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <section className="page-head">
        <h1>Contact</h1>
        <p>If you have a suggestion, a question, or a film you’d like to see on the site, write to us.</p>
      </section>

      <section className="section contact">
        <form className="form" onSubmit={submit} noValidate>
          {sent && (
            <p className="form__ok" role="status">
              Thank you, your message has been sent.
            </p>
          )}

          <label>
            Name
            <input name="name" value={form.name} onChange={update} aria-invalid={!!errors.name} />
            {errors.name && <span className="form__err">{errors.name}</span>}
          </label>

          <label>
            E-mail
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className="form__err">{errors.email}</span>}
          </label>

          <label>
            Topic
            <input name="subject" value={form.subject} onChange={update} />
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="6"
              value={form.message}
              onChange={update}
              aria-invalid={!!errors.message}
            />
            {errors.message && <span className="form__err">{errors.message}</span>}
          </label>

          <button type="submit" className="btn btn--gold">
            Send
          </button>
        </form>

        <aside className="contact__info">
          <h3>Data</h3>
          <dl>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </dd>
            <dt>Phone number</dt>
            <dd>{CONTACT.phone}</dd>
            <dt>Address</dt>
            <dd>{CONTACT.address}</dd>
          </dl>
        </aside>
      </section>
    </>
  );
}