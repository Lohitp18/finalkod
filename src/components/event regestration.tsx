import React, { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

// ✅ Sample event images
import event1 from "../kod (1).jpg";
import event2 from "../kod (1).jpg";
import event3 from "../kod (1).jpg";
import event4 from "../kod (1).jpg";

type PaymentMode = "cash" | "online";

const EventsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [formValues, setFormValues] = useState({
    name: "",
    phone: "",
    usn: "",
    paymentMode: "cash" as PaymentMode,
    utr: "",
    ticketNumber: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);

  const events = [
    {
      name: "Traditional Dance",
      image: event1,
      type: "Group",
      amount: "₹200",
      description: "A mesmerizing group performance celebrating Tulunadu culture.",
    },
    {
      name: "Solo Singing",
      image: event2,
      type: "Solo",
      amount: "₹100",
      description: "Showcase your singing talent with traditional or folk songs.",
    },
    {
      name: "Cooking Competition",
      image: event3,
      type: "Duo",
      amount: "₹150",
      description: "Prepare traditional dishes in pairs using local ingredients.",
    },
    {
      name: "Rangoli Art",
      image: event4,
      type: "Solo",
      amount: "₹100",
      description: "Express creativity through vibrant traditional Rangolis.",
    },
  ];

  const isOnline = useMemo(() => formValues.paymentMode === "online", [formValues.paymentMode]);

  const openRegister = (eventName: string) => {
    setSelectedEvent(eventName);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
    setFormValues({ name: "", phone: "", usn: "", paymentMode: "cash", utr: "", ticketNumber: "" });
    setSubmitting(false);
    setError(null);
    setSuccessId(null);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessId(null);
    try {
      if (!formValues.name || !formValues.phone || !formValues.usn) {
        throw new Error("Please fill all required fields");
      }
      if (formValues.paymentMode === "online" && !formValues.utr) {
        throw new Error("UTR is required for online payments");
      }
      const res = await fetch("/api/register/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formValues.name,
          phone: formValues.phone,
          usn: formValues.usn,
          paymentMode: formValues.paymentMode,
          utr: formValues.paymentMode === "online" ? formValues.utr : undefined,
          ticketNumber: formValues.ticketNumber || undefined,
          eventName: selectedEvent || undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || "Failed to register");
      }
      const data = await res.json();
      setSuccessId(data.id);
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-red-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-900 mb-4">
            Event Lineup
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-700 to-yellow-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore all the events happening at <span className="font-semibold text-red-700">Kesarad Onji Dina</span>.
          </p>
        </div>

        {/* Event Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-red-900 mb-2">{event.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{event.description}</p>

                {/* Amount & Type */}
                <div className="flex justify-center items-center space-x-4 text-sm font-semibold mb-5">
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                    💰 {event.amount}
                  </span>
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full">
                    👥 {event.type}
                  </span>
                </div>

                {/* Register Button */}
                <button onClick={() => openRegister(event.name)} className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-700 to-yellow-700 text-white font-bold px-6 py-3 rounded-lg hover:from-red-600 hover:to-yellow-600 transform hover:scale-105 transition-all shadow-md">
                  <span>Register</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={closeModal} />
          <div className="relative z-10 w-full max-w-lg mx-4 bg-white rounded-2xl shadow-xl">
            <div className="px-6 py-4 border-b">
              <h3 className="text-xl font-bold text-red-900">Event Registration</h3>
              {selectedEvent && <p className="text-sm text-gray-600">Selected: {selectedEvent}</p>}
            </div>
            <form onSubmit={onSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input name="name" value={formValues.name} onChange={onChange} required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" placeholder="Your full name" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone</label>
                  <input name="phone" value={formValues.phone} onChange={onChange} required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" placeholder="10-digit number" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">USN</label>
                  <input name="usn" value={formValues.usn} onChange={onChange} required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" placeholder="Your USN" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Payment Mode</label>
                  <select name="paymentMode" value={formValues.paymentMode} onChange={onChange} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500">
                    <option value="cash">Cash</option>
                    <option value="online">Online</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Ticket/Coupon No. (optional)</label>
                  <input name="ticketNumber" value={formValues.ticketNumber} onChange={onChange} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" placeholder="e.g., TKT123" />
                </div>
              </div>
              {isOnline && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">UTR (for online)</label>
                  <input name="utr" value={formValues.utr} onChange={onChange} required={isOnline} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" placeholder="Enter payment UTR" />
                </div>
              )}

              {error && <p className="text-sm text-red-600">{error}</p>}
              {successId && <p className="text-sm text-green-600">Registered successfully. Ref: {successId}</p>}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button type="button" onClick={closeModal} className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">Cancel</button>
                <button disabled={submitting} className="px-5 py-2 rounded-lg bg-gradient-to-r from-red-700 to-yellow-700 text-white font-semibold hover:from-red-600 hover:to-yellow-600 disabled:opacity-60">
                  {submitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default EventsPage;
