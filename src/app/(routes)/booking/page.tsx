"use client";

import React, { useState } from "react";
import {
  Scissors,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  ArrowRight,
  Check,
  X,
} from "lucide-react";

const BookingPage = () => {
  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({
    service: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [showModal, setShowModal] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const services = [
    "Hair Styling",
    "Hair Color",
    "Facial Treatments",
    "Bridal Services",
    "Hair Spa",
    "Makeup",
    "Manicure & Pedicure",
  ];

  const availableTimes = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
  ];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleConfirmBooking = () => {
    setShowModal(false);
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setFormData({
        service: "",
        date: "",
        time: "",
        name: "",
        phone: "",
        email: "",
        notes: "",
      });
      setFormStep(1);
    }, 5000);
  };

  const nextStep = () => {
    setFormStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setFormStep((prev) => prev - 1);
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    return maxDate.toISOString().split("T")[0];
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-pink-500/10 to-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-72 h-72 bg-gradient-to-tr from-blue-500/10 to-purple-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Page Title */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-wider">
            Book Your Appointment
          </h1>
          <div className="flex items-center justify-center mt-4">
            <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent w-16" />
            <Scissors className="mx-4 w-5 h-5 text-white/80 rotate-45" />
            <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent w-16" />
          </div>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto">
            Select your preferred service, date, and time to schedule your
            appointment with our expert stylists.
          </p>
        </div>

        {/* Booking Success Message */}
        {bookingSuccess ? (
          <div className="max-w-xl mx-auto bg-white/10 backdrop-blur-md rounded-xl p-10 border border-white/20 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/20 rounded-full mb-6">
              <Check className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="text-3xl font-serif font-medium mb-4">
              Booking Successful!
            </h2>
            <p className="text-white/80 mb-6">
              Thank you for booking with us. We look forward to welcoming you to
              our salon.
            </p>
            <div className="p-4 bg-white/5 rounded-lg text-sm text-white/60 mb-6">
              A confirmation email has been sent to {formData.email}
            </div>
            <button
              onClick={() => setBookingSuccess(false)}
              className="bg-white text-black px-8 py-3 rounded-md font-medium hover:bg-white/90 transition-colors"
            >
              Return to Home
            </button>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            {/* Multi-step Progress Bar */}
            <div className="flex items-center justify-between mb-12 max-w-md mx-auto">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    formStep >= 1
                      ? "bg-white text-black"
                      : "bg-white/20 text-white"
                  }`}
                >
                  1
                </div>
                <span className="text-xs mt-2 text-white/70">Service</span>
              </div>
              <div
                className={`h-px w-full ${
                  formStep >= 2 ? "bg-white" : "bg-white/20"
                }`}
              ></div>
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    formStep >= 2
                      ? "bg-white text-black"
                      : "bg-white/20 text-white"
                  }`}
                >
                  2
                </div>
                <span className="text-xs mt-2 text-white/70">Date & Time</span>
              </div>
              <div
                className={`h-px w-full ${
                  formStep >= 3 ? "bg-white" : "bg-white/20"
                }`}
              ></div>
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    formStep >= 3
                      ? "bg-white text-black"
                      : "bg-white/20 text-white"
                  }`}
                >
                  3
                </div>
                <span className="text-xs mt-2 text-white/70">Your Info</span>
              </div>
            </div>

            {/* Booking Form */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 md:p-10 border border-white/20">
              <form onSubmit={handleSubmit}>
                {/* Step 1: Service Selection */}
                {formStep === 1 && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-serif font-medium mb-6">
                      Select a Service
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {services.map((service) => (
                        <div
                          key={service}
                          className={`p-4 rounded-lg border ${
                            formData.service === service
                              ? "border-white bg-white/20"
                              : "border-white/20 hover:border-white/50"
                          } cursor-pointer transition-all duration-300`}
                          onClick={() => setFormData({ ...formData, service })}
                        >
                          <div className="flex items-start">
                            <div
                              className={`w-5 h-5 rounded-full border-2 mr-3 mt-1 flex-shrink-0 ${
                                formData.service === service
                                  ? "border-white bg-white"
                                  : "border-white/50"
                              }`}
                            >
                              {formData.service === service && (
                                <div className="w-full h-full rounded-full bg-black scale-50"></div>
                              )}
                            </div>
                            <div>
                              <h3 className="font-medium">{service}</h3>
                              <p className="text-sm text-white/60 mt-1">
                                Expert {service.toLowerCase()} services for all
                                types and occasions.
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end mt-8">
                      <button
                        type="button"
                        onClick={nextStep}
                        disabled={!formData.service}
                        className={`flex items-center px-8 py-3 rounded-md font-serif transition-all duration-300 ${
                          formData.service
                            ? "bg-white text-black hover:bg-white/90"
                            : "bg-white/30 text-white/50 cursor-not-allowed"
                        }`}
                      >
                        <span>Continue</span>
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Date & Time Selection */}
                {formStep === 2 && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-serif font-medium mb-6">
                      Select Date & Time
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Date Selection */}
                      <div className="space-y-3">
                        <label className="block text-white/80 mb-2 flex items-center">
                          <Calendar className="w-5 h-5 mr-2" />
                          Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          min={getTomorrowDate()}
                          max={getMaxDate()}
                          className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-white/50 text-white"
                          required
                        />
                      </div>

                      {/* Time Selection */}
                      <div className="space-y-3">
                        <label className="block text-white/80 mb-2 flex items-center">
                          <Clock className="w-5 h-5 mr-2" />
                          Time
                        </label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-white/50 text-white appearance-none"
                          required
                        >
                          <option value="" disabled>
                            Select a time
                          </option>
                          {availableTimes.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-between mt-8">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="px-6 py-3 border border-white/20 rounded-md text-white hover:bg-white/10 transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={nextStep}
                        disabled={!formData.date || !formData.time}
                        className={`flex items-center px-8 py-3 rounded-md font-serif transition-all duration-300 ${
                          formData.date && formData.time
                            ? "bg-white text-black hover:bg-white/90"
                            : "bg-white/30 text-white/50 cursor-not-allowed"
                        }`}
                      >
                        <span>Continue</span>
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Personal Information */}
                {formStep === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-serif font-medium mb-6">
                      Your Information
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <label className="block text-white/80 mb-2 flex items-center">
                          <User className="w-5 h-5 mr-2" />
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                          className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-white/50 text-white"
                          required
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-2">
                        <label className="block text-white/80 mb-2 flex items-center">
                          <Phone className="w-5 h-5 mr-2" />
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Your phone number"
                          className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-white/50 text-white"
                          required
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="block text-white/80 mb-2 flex items-center">
                        <Mail className="w-5 h-5 mr-2" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Your email address"
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-white/50 text-white"
                        required
                      />
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                      <label className="block text-white/80 mb-2">
                        Special Requests (Optional)
                      </label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Any special requests or notes for your stylist..."
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-white/50 text-white h-28"
                      />
                    </div>

                    <div className="flex justify-between mt-8">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="px-6 py-3 border border-white/20 rounded-md text-white hover:bg-white/10 transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={
                          !formData.name || !formData.phone || !formData.email
                        }
                        className={`flex items-center px-8 py-3 rounded-md font-serif transition-all duration-300 ${
                          formData.name && formData.phone && formData.email
                            ? "bg-white text-black hover:bg-white/90"
                            : "bg-white/30 text-white/50 cursor-not-allowed"
                        }`}
                      >
                        <span>Book Appointment</span>
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Booking Summary Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm">
          <div className="bg-neutral-900 border border-white/20 rounded-xl p-8 max-w-md w-full">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-xl font-serif font-medium">
                Booking Summary
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between p-3 border-b border-white/10">
                <span className="text-white/70">Service:</span>
                <span className="font-medium">{formData.service}</span>
              </div>
              <div className="flex justify-between p-3 border-b border-white/10">
                <span className="text-white/70">Date:</span>
                <span className="font-medium">{formData.date}</span>
              </div>
              <div className="flex justify-between p-3 border-b border-white/10">
                <span className="text-white/70">Time:</span>
                <span className="font-medium">{formData.time}</span>
              </div>
              <div className="flex justify-between p-3 border-b border-white/10">
                <span className="text-white/70">Name:</span>
                <span className="font-medium">{formData.name}</span>
              </div>
            </div>

            <div className="p-4 bg-yellow-500/10 text-yellow-200 rounded-lg mb-8 text-sm">
              <p className="font-medium">Feature for demo only</p>
              <p className="text-yellow-200/70 mt-1">
                This is a demo booking system. No actual appointments will be
                made.
              </p>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setShowModal(false)}
                className="w-full px-4 py-3 border border-white/20 rounded-md text-white hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmBooking}
                className="w-full px-4 py-3 bg-white text-black rounded-md hover:bg-white/90 transition-colors"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingPage;
