import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import api from "../../utils/api";
import { usePortfolioAnimations } from "../../hooks/usePortfolioAnimations";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  preferredContact: "email",
  // honeypot field - real users never fill this in; bots often do
  company: "",
};

const ContactForm = () => {
  const { reveal } = usePortfolioAnimations();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [statusMessage, setStatusMessage] = useState("");

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required";
    if (!/^[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}$/.test(form.email)) next.email = "Enter a valid email address";
    if (!form.subject.trim()) next.subject = "Subject is required";
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = "Message should be at least 10 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;
    if (form.company) return; // honeypot triggered — silently drop
    if (!validate()) return;

    setStatus("loading");
    try {
      const { company, ...payload } = form;
      const res = await api.post("/contact", payload);
      setStatus("success");
      setStatusMessage(res.data?.message || "Your message has been sent successfully.");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setStatusMessage(
        err.response?.data?.message || "Something went wrong while sending your message. Please try again."
      );
    }
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-md bg-white/[0.03] border text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-400/60 transition-colors ${
      errors[field] ? "border-red-400/60" : "border-white/10"
    }`;

  return (
    <motion.form
      {...reveal()}
      onSubmit={handleSubmit}
      noValidate
      className="glass rounded-xl p-6 sm:p-8 space-y-5"
    >
      {/* Honeypot field — hidden from real users via CSS, not display:none so bots still fill it */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={handleChange}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-xs font-mono text-slate-400 mb-1.5">
            Full Name
          </label>
          <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} className={inputClass("fullName")} placeholder="Your name" />
          {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-xs font-mono text-slate-400 mb-1.5">
            Email Address
          </label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={inputClass("email")} placeholder="you@example.com" />
          {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-xs font-mono text-slate-400 mb-1.5">
            Phone Number <span className="text-slate-600">(optional)</span>
          </label>
          <input id="phone" name="phone" value={form.phone} onChange={handleChange} className={inputClass("phone")} placeholder="+91 xxxxxxxxxx" />
        </div>
        <div>
          <label htmlFor="preferredContact" className="block text-xs font-mono text-slate-400 mb-1.5">
            Preferred Contact Method
          </label>
          <select id="preferredContact" name="preferredContact" value={form.preferredContact} onChange={handleChange} className={inputClass("preferredContact")}>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-xs font-mono text-slate-400 mb-1.5">
          Subject
        </label>
        <input id="subject" name="subject" value={form.subject} onChange={handleChange} className={inputClass("subject")} placeholder="Internship opportunity, project inquiry, etc." />
        {errors.subject && <p className="text-xs text-red-400 mt-1">{errors.subject}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-mono text-slate-400 mb-1.5">
          Message
        </label>
        <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} className={inputClass("message")} placeholder="Tell me a bit about what you have in mind..." />
        {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-emerald-500 text-base-950 font-semibold text-sm hover:bg-emerald-400 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending...
          </>
        ) : (
          "Send Message"
        )}
      </button>

      {status === "success" && (
        <p className="flex items-center gap-2 text-sm text-emerald-400">
          <CheckCircle2 size={16} /> {statusMessage}
        </p>
      )}
      {status === "error" && (
        <p className="flex items-center gap-2 text-sm text-red-400">
          <AlertCircle size={16} /> {statusMessage}
        </p>
      )}
    </motion.form>
  );
};

export default ContactForm;
