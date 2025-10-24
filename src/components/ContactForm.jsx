import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
      setSent(false);
      alert(
        "Message simulated as sent. Hook a real endpoint to send it for real."
      );
    }, 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto bg-slate-800 rounded-xl p-6"
    >
      <h3 className="text-2xl font-semibold mb-4">Contact</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-full p-3 bg-slate-700 rounded"
          required
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          className="w-full p-3 bg-slate-700 rounded"
          required
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message"
          className="w-full p-3 bg-slate-700 rounded h-32"
          required
        />
        <div className="flex items-center gap-4">
          <button
            disabled={sent}
            type="submit"
            className="px-5 py-2 bg-teal-400 text-slate-900 rounded-md font-medium"
          >
            {sent ? "Sending..." : "Send Message"}
          </button>
          <div className="text-slate-400 text-sm">
            Or email at{" "}
            <a
              href="mailto:sharma.9304.rohit@gmail.com"
              className="text-teal-300"
            >
              sharma.9304.rohit@gmail.com
            </a>
          </div>
        </div>
      </form>
    </motion.div>
  );
}
