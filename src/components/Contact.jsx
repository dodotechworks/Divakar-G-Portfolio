import React, { useState } from 'react';
import { Mail, Phone, Notebook, Share, ContactRound } from 'lucide-react';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('email', form.email);
    formData.append('phone', form.phone);
    formData.append('message', form.message);

    try {
      const response = await fetch('https://formspree.io/f/xkgqnppv', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setSubmitted(true);
        setForm({ name: '', email: '', phone: '', message: '' });
      } else {
        alert('Oops! There was a problem submitting your form.');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Oops! There was a problem submitting your form.');
    }
  };

  return (
    <section id='contact'>
      <div className="Contact">
        <div className="border-3 border-white/30 rounded-2xl p-10 mb-7 bg-blue/20 backdrop-blur-2xl">
          <h1 className="font-bold text-4xl mb-3 text-center">Get in Touch</h1>
          {submitted && (
            <p className="text-green-400 text-center mb-4">
              Thank you! Your message has been sent.
            </p>
          )}
          <form className="mt-5" onSubmit={handleSubmit}>
            <div className="flex items-center">
              <ContactRound className="w-8 h-8 opacity-70" />
              <input
                type="text"
                name="name"
                placeholder="Type your name"
                value={form.name}
                onChange={handleChange}
                className="w-full font-light p-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 ml-4"
                required
              />
            </div>

            <div className="flex items-center mt-5">
              <Mail className="w-8 h-8 opacity-70" />
              <input
                type="email"
                name="email"
                placeholder="Type your mail id"
                value={form.email}
                onChange={handleChange}
                className="w-full font-light p-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 ml-4"
                required
              />
            </div>

            <div className="flex items-center mt-5">
              <Phone className="w-8 h-8 opacity-70" />
              <input
                type="tel"
                name="phone"
                placeholder="Type your mobile number"
                value={form.phone}
                onChange={handleChange}
                className="w-full font-light p-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 ml-4"
                required
              />
            </div>

            <div className="flex mt-5">
              <Notebook className="w-8 h-8 opacity-70" />
              <textarea
                name="message"
                placeholder="Type your content here"
                value={form.message}
                onChange={handleChange}
                className="w-full font-light p-2 h-28 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 ml-4"
                required
              />
            </div>

            <div className="flex justify-end mt-4">
              <button type="submit">
                <Share className="cursor-pointer hover:text-blue-300" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
