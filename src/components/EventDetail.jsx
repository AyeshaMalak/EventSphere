import React, { useState, useRef } from "react";
import { Calendar, Clock, MapPin, X } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Swal from "sweetalert2"; // ✅ SweetAlert2 import

export default function EventDetail({ event, onBack }) {
  const [open, setOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const ticketRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      role: e.target.role.value,
      ticket: e.target.ticket.value,
      code: "EVT-" + Math.floor(100000 + Math.random() * 900000),
    };
    setSubmittedData(data);
  };

  const downloadPDF = async () => {
    const input = ticketRef.current;
    const canvas = await html2canvas(input, {
      scale: 2,
      backgroundColor: "#1f2937", // fallback dark background
    });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // ✅ Resize image properly to fit PDF
    const imgProps = pdf.getImageProperties(imgData);
    const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;
    const marginY = (pdfHeight - imgHeight) / 2; // center vertically

    pdf.addImage(imgData, "PNG", 0, marginY, pdfWidth, imgHeight);

    // ✅ Correct template literal for file name
    pdf.save(`${event.name}-Ticket.pdf`);

    // ✅ SweetAlert after PDF download
    Swal.fire({
      title: "Success!",
      text: "Your ticket has been successfully downloaded.",
      icon: "success",
      confirmButtonText: "Go to Home",
      confirmButtonColor: "#FACC15",
      background: "#111827",
      color: "#fff",
    }).then(() => {
      window.location.href = "/"; // ✅ redirect to homepage
    });
  };

  return (
    <section
      style={{ backgroundColor: "#0a0a0a", color: "white" }}
      className="pb-16"
    >
      {/* Hero Banner */}
      <div className="relative h-72 w-full">
        <img
          src={event.image}
          alt={event.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center px-4">
          <h1 className="text-3xl md:text-4xl font-bold">{event.name}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 mt-10">
        <div
          className="border rounded-2xl p-6 shadow-lg"
          style={{ backgroundColor: "#111827", borderColor: "#374151" }}
        >
          <div className="grid gap-4 sm:grid-cols-3 text-gray-300">
            <p className="flex items-center gap-2">
              <Calendar size={18} style={{ color: "#FACC15" }} />
              {new Date(event.date).toLocaleDateString()}
            </p>
            <p className="flex items-center gap-2">
              <Clock size={18} style={{ color: "#FACC15" }} />
              {event.time}
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={18} style={{ color: "#FACC15" }} />
              {event.venue}, {event.city}
            </p>
          </div>

          <p className="mt-6 text-lg text-gray-200 leading-relaxed">
            {event.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => setOpen(true)}
              className="px-6 py-3 font-medium rounded-xl shadow transition"
              style={{ backgroundColor: "#3B82F6", color: "#fff" }}

            >
              RSVP / Register
            </button>
            <button
              onClick={onBack}
              className="px-6 py-3 border rounded-xl transition"
              style={{
                borderColor: "#9CA3AF",
                color: "#D1D5DB",
              }}
            >
              Back to Events
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div
            className="border rounded-2xl shadow-xl max-w-md w-full p-6 relative"
            style={{ backgroundColor: "#111827", borderColor: "#374151" }}
          >
            <button
              onClick={() => {
                setOpen(false);
                setSubmittedData(null);
              }}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>

            {!submittedData ? (
              <>
                <h2 className="text-2xl font-bold mb-4">
                  Register for {event.name}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {["name", "email", "phone", "role"].map((field, idx) => (
                    <input
                      key={idx}
                      type={
                        field === "email"
                          ? "email"
                          : field === "phone"
                          ? "tel"
                          : "text"
                      }
                      name={field}
                      placeholder={
                        field.charAt(0).toUpperCase() + field.slice(1)
                      }
                      required={field !== "role"}
                      className="w-full px-4 py-3 rounded-lg text-white border"
                      style={{
                        backgroundColor: "#1f2937",
                        borderColor: "#374151",
                      }}
                    />
                  ))}
                  <select
                    name="ticket"
                    required
                    className="w-full px-4 py-3 rounded-lg text-white border"
                    style={{
                      backgroundColor: "#1f2937",
                      borderColor: "#374151",
                    }}
                  >
                    <option value="">Select Ticket Type</option>
                    <option value="General">General Admission</option>
                    <option value="VIP">VIP Access</option>
                    <option value="Student">Student Pass</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 font-medium rounded-lg"
                    style={{ backgroundColor: "#FACC15", color: "#000" }}
                  >
                    Submit Registration
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-6">
                <h3
                  className="text-xl font-semibold mb-4"
                  style={{ color: "#FACC15" }}
                >
                 Registration Confirmed!
                </h3>

                {/* Entry Ticket Card */}
                <div
                  ref={ticketRef}
                  className="rounded-xl p-5 shadow-lg text-left"
                  style={{
                    backgroundColor: "#1f2937",
                    border: "2px dashed #FACC15",
                  }}
                >
                  {/* Event Image */}
                  <img
                    src={event.image}
                    alt={event.name}
                    className="rounded-lg mb-4 w-full h-40 object-cover"
                  />

                  <h4
                    className="text-lg font-bold mb-2"
                    style={{ color: "#FACC15" }}
                  >
                    🎟️ Entry Pass
                  </h4>
                  <p>
                    <span className="font-medium">Name:</span>{" "}
                    {submittedData.name}
                  </p>
                  <p>
                    <span className="font-medium">Email:</span>{" "}
                    {submittedData.email}
                  </p>
                  <p>
                    <span className="font-medium">Phone:</span>{" "}
                    {submittedData.phone}
                  </p>
                  <p>
                    <span className="font-medium">Role:</span>{" "}
                    {submittedData.role}
                  </p>
                  <p>
                    <span className="font-medium">Ticket:</span>{" "}
                    {submittedData.ticket}
                  </p>
                  <p className="mt-2 font-mono" style={{ color: "#FACC15" }}>
                    Code: {submittedData.code}
                  </p>

                  {/* QR Code */}
                  <div className="mt-4 flex justify-center">
                    <QRCodeCanvas
                      value={JSON.stringify(submittedData)}
                      size={120}
                      bgColor="#1f2937"
                      fgColor="#FACC15"
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                </div>

                {/* PDF Button */}
                <button
                  onClick={downloadPDF}
                  className="mt-4 px-6 py-2 rounded-lg"
                  style={{ backgroundColor: "#FACC15", color: "#000" }}
                >
                  Download Ticket (PDF)
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
