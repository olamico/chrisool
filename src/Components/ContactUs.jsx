import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Send,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react";

const Contact = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Submitting...");
    setTimeout(() => {
      setStatus("Thank you! Our team will contact you within 48 hours.");
    }, 1500);
  };

  const inputStyles =
    "w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all";

  return (
    <section id="contact" className="bg-[#020617] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 tracking-tight text-center md:text-left">
          Contact & <span className="text-blue-500">Enroll</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-slate-900/30 border border-slate-800 p-8 md:p-12 rounded-[2.5rem] backdrop-blur-sm">
          {/* Form Side */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Ready to start?
            </h3>
            <p className="text-slate-400 mb-8">
              Fill this form and our team will contact you within 48 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your full name"
                  required
                  className={inputStyles}
                />
                <input
                  type="email"
                  placeholder="Email address"
                  required
                  className={inputStyles}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone number"
                  required
                  className={inputStyles}
                />
                <select
                  className={inputStyles + " appearance-none cursor-pointer"}
                >
                  <option value="" className="bg-slate-900">
                    Choose a course
                  </option>
                  <option className="bg-slate-900">
                    Front-end Web Development
                  </option>
                  <option className="bg-slate-900">Data Analytics</option>
                  <option className="bg-slate-900">UI/UX Design</option>
                </select>
              </div>
              <textarea
                rows="4"
                placeholder="Message (optional)"
                className={inputStyles}
              ></textarea>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                Request Info <Send size={18} />
              </button>
              {status && (
                <p className="text-blue-400 text-sm mt-4 italic">{status}</p>
              )}
            </form>
          </div>

          {/* Info Side */}
          <div className="flex flex-col justify-between space-y-10 lg:pl-12 lg:border-l border-slate-800">
            <div className="space-y-8">
              {/* Addresses Section */}
              <div>
                <h4 className="flex items-center gap-2 text-white font-bold text-lg mb-6">
                  <MapPin size={20} className="text-blue-500" /> Our Offices
                </h4>

                <div className="space-y-6">
                  {/* Location 1 */}
                  <div className="group">
                    <p className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.2em] mb-1">
                      Location I
                    </p>
                    <p className="text-slate-200 font-semibold">
                      12 Adekunle Street, Ilorin, Kwara State
                    </p>
                  </div>

                  {/* Location 2 */}
                  <div className="group">
                    <p className="text-emerald-500 font-mono text-[10px] uppercase tracking-[0.2em] mb-1">
                      Location II
                    </p>
                    <p className="text-slate-200 font-semibold">
                      5 Oshikola Street, Eleyele Lagere, Ile-Ife, Osun State
                    </p>
                  </div>
                </div>
              </div>

              {/* Restored Phone Numbers */}
              <div className="pt-6 border-t border-slate-800/50">
                <h4 className="flex items-center gap-2 text-white font-bold text-lg mb-4">
                  <Phone size={20} className="text-blue-500" /> Call or WhatsApp
                </h4>
                <div className="space-y-2">
                  <p className="text-2xl text-white font-bold tracking-tight">
                    08133811146
                  </p>
                  <p className="text-2xl text-white  tracking-tight font-bold">
                    08067952729
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div>
                <h4 className="flex items-center gap-2 text-white font-bold text-lg mb-2">
                  <Clock size={20} className="text-blue-500" /> Opening hours
                </h4>
                <p className="text-slate-400 text-sm">
                  Mon — Fri: 9:00 — 17:00 | Sat: 9:00 — 13:00
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
