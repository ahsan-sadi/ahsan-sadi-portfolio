import { useState } from "react";
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineChatAlt2,
  HiOutlineCheckCircle,
} from "react-icons/hi";
import { FaGithub, FaLinkedin, FaTwitter, FaPaperPlane } from "react-icons/fa";
import Reveal from "./Reveal";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        submitting: false,
        submitted: false,
        error: "Please fill in all required fields.",
      });
      return;
    }

    setStatus({ submitting: true, submitted: false, error: null });

    // Simulate sending message
    setTimeout(() => {
      setStatus({ submitting: false, submitted: true, error: null });
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Auto-hide success message after 6 seconds
      setTimeout(() => {
        setStatus((prev) => ({ ...prev, submitted: false }));
      }, 6000);
    }, 1000);
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-ink"
    >
      {/* Section Header */}
      <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
          <HiOutlineChatAlt2 className="text-sm" />
          <span>Get In Touch</span>
        </span>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-50">
          Let's <span className="text-gradient-brand">Connect</span>
        </h2>

        <p className="text-base sm:text-lg text-zinc-400">
          Have an entry-level opening, internship, freelance project, or simply
          want to chat about tech? My inbox is always open.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Direct Info Cards & Social Links (5 cols) */}
        <Reveal delay={80} className="lg:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-card p-6 sm:p-8 space-y-6">
            <h3 className="font-display text-xl font-bold text-zinc-50">
              Contact Information
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              I am actively looking for full-time junior frontend or full-stack
              opportunities and am available to join immediately.
            </p>

            <div className="space-y-4 pt-2">
              {/* Email */}
              <a
                href="mailto:youremail@example.com"
                className="flex items-start gap-4 p-3.5 rounded-xl bg-white/[0.03] hover:bg-gold/5 border border-white/10 hover:border-gold/40 transition group"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 text-gold flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <HiOutlineMail className="text-xl" />
                </div>
                <div>
                  <span className="text-xs text-zinc-500 font-medium block">
                    Email Address
                  </span>
                  <span className="text-sm font-semibold text-zinc-100 group-hover:text-gold transition-colors">
                    sadimern2102@gmail.com
                  </span>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+8801797573597"
                className="flex items-start gap-4 p-3.5 rounded-xl bg-white/[0.03] hover:bg-gold/5 border border-white/10 hover:border-gold/40 transition group"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 text-gold flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <HiOutlinePhone className="text-xl" />
                </div>
                <div>
                  <span className="text-xs text-zinc-500 font-medium block">
                    Phone / WhatsApp
                  </span>
                  <span className="text-sm font-semibold text-zinc-100 group-hover:text-gold transition-colors">
                    +8801797573597
                  </span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-4 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="w-10 h-10 rounded-lg bg-gold/10 text-gold flex items-center justify-center shrink-0">
                  <HiOutlineLocationMarker className="text-xl" />
                </div>
                <div>
                  <span className="text-xs text-zinc-500 font-medium block">
                    Location
                  </span>
                  <span className="text-sm font-semibold text-zinc-100">
                    Dhaka, Bangladesh (Remote / On-site)
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links Bar */}
            <div className="pt-4 border-t border-white/10">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-3">
                Social Profiles
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/ahsan-sadi"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-gold/10 hover:text-gold hover:-translate-y-1 flex items-center justify-center text-zinc-300 border border-white/10 hover:border-gold/40 transition-all duration-300"
                >
                  <FaGithub className="text-lg" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ahsan-sadi-b82b78254/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-gold/10 hover:text-gold hover:-translate-y-1 flex items-center justify-center text-zinc-300 border border-white/10 hover:border-gold/40 transition-all duration-300"
                >
                  <FaLinkedin className="text-lg" />
                </a>
                <a
                  href="https://twitter.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter Profile"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-gold/10 hover:text-gold hover:-translate-y-1 flex items-center justify-center text-zinc-300 border border-white/10 hover:border-gold/40 transition-all duration-300"
                >
                  <FaTwitter className="text-lg" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Column: Interactive Contact Form (7 cols) */}
        <Reveal delay={160} className="lg:col-span-7">
          <div className="rounded-2xl border border-white/10 bg-card p-6 sm:p-10">
            <h3 className="font-display text-xl font-bold text-zinc-50 mb-2">
              Send a Direct Message
            </h3>
            <p className="text-sm text-zinc-500 mb-6">
              Fill out the form below and I'll respond as soon as possible.
            </p>

            {/* Success Toast */}
            {status.submitted && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-400/10 border border-emerald-400/30 text-emerald-300 flex items-center gap-3">
                <HiOutlineCheckCircle className="text-2xl text-emerald-400 shrink-0" />
                <div>
                  <p className="text-sm font-bold">
                    Message sent successfully!
                  </p>
                  <p className="text-xs text-emerald-400/80">
                    Thank you for reaching out. I'll get back to you shortly.
                  </p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {status.error && (
              <div className="mb-6 p-3 rounded-xl bg-rose-400/10 border border-rose-400/30 text-rose-300 text-sm">
                {status.error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-zinc-300 mb-1.5"
                  >
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-gold/60 focus:bg-white/[0.07]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-zinc-300 mb-1.5"
                  >
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-gold/60 focus:bg-white/[0.07]"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-semibold text-zinc-300 mb-1.5"
                >
                  Subject / Role
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job Opportunity / Project Inquiry"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-gold/60 focus:bg-white/[0.07]"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-zinc-300 mb-1.5"
                >
                  Your Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hello! We are looking for a Junior Frontend Developer to join our team..."
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-gold/60 focus:bg-white/[0.07] resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status.submitting}
                className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-brand px-8 py-3.5 font-bold text-ink shadow-lg shadow-gold/25 hover:shadow-gold/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status.submitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <FaPaperPlane className="text-sm" />
                  </>
                )}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
