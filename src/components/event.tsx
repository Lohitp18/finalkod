import React, { useState } from "react";

const EventRegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    usn: "",
    phone: "",
    event: "",
    eventTicket: "",
    totalAmount: "",
    mode: "",
    paidTo: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxykLEvaTHbXqthu522VmgE1KPar_c9FT2xHwzB5GAz0tE4Dwf54SlInUeqHPOWJB6R/exec";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      setMessage("✅ Registration submitted successfully!");
      setFormData({
        name: "",
        usn: "",
        phone: "",
        event: "",
        eventTicket: "",
        totalAmount: "",
        mode: "",
        paidTo: "",
      });
    } catch (err) {
      console.error(err);
      setMessage("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-900 via-black to-amber-950 p-6 pt-36">
      <form
        onSubmit={handleSubmit}
        className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl w-full max-w-md text-white"
      >
        {/* Floating Glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-400/20 via-transparent to-orange-600/10 blur-2xl pointer-events-none"></div>

        <h2 className="text-3xl font-extrabold text-center mb-6 tracking-wider text-amber-400 drop-shadow-[0_3px_4px_rgba(0,0,0,0.7)]">
          Event Registration
        </h2>

        <div className="space-y-4">
          {[
            { name: "name", placeholder: "Full Name", type: "text" },
            { name: "usn", placeholder: "USN", type: "text" },
            { name: "phone", placeholder: "Phone Number", type: "tel" },
            { name: "event", placeholder: "Event Name", type: "text" },
            { name: "eventTicket", placeholder: "Event Ticket No.", type: "text" },
            { name: "totalAmount", placeholder: "Total Amount", type: "number" },
            { name: "paidTo", placeholder: "Paid To (Person Name)", type: "text" },
          ].map((field) => (
            <input
              key={field.name}
              type={field.type}
              name={field.name}
              value={(formData as any)[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              required
              className="w-full bg-black/40 border border-amber-600/40 rounded-xl px-4 py-3 placeholder-gray-300 text-white focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all duration-300"
            />
          ))}

          <select
            name="mode"
            value={formData.mode}
            onChange={handleChange}
            required
            className="w-full bg-black/40 border border-amber-600/40 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all duration-300"
          >
            <option value="">Select Payment Mode</option>
            <option value="Online">Online</option>
            <option value="Cash">Cash</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-orange-500 hover:to-amber-500 rounded-xl font-bold text-lg shadow-lg hover:shadow-amber-600/40 transition-all duration-300 disabled:opacity-60"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>

        {message && (
          <p className="text-center mt-4 text-sm font-semibold text-amber-300">
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default EventRegistrationForm;
