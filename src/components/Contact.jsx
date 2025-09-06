import { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const res = await fetch("https://formspree.io/f/mwpqvdaz", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      setStatus("✅ Message sent successfully!");
      form.reset();
    } else {
      setStatus("❌ Oops! Something went wrong.");
    }
  };

  return (
    <section className="bg-black/50 rounded-xl p-6">
      <div className="max-w-xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          Let's <span className="text-indigo-500">Connect</span>
        </motion.h2>

        <p className="text-gray-400 mb-10">
          Got a project or idea? Feel free to reach out.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-3 bg-gray-800 rounded-md text-white placeholder-gray-400 focus:outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-3 bg-gray-800 rounded-md text-white placeholder-gray-400 focus:outline-none"
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="w-full p-3 bg-gray-800 rounded-md text-white placeholder-gray-400 focus:outline-none"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-md font-semibold transition-all"
          >
            Send Message
          </button>

          {status && (
            <p className="text-sm text-green-400 mt-2">{status}</p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
