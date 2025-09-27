"use client";
import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Sparkles,
  ArrowRight,
  X,
  Check,
  Calendar,
  User,
} from "lucide-react";
import Image from "next/image";

const ContactUs = () => {
  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    preferredDate: "",
    preferredTime: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const services = [
    "Hair Styling",
    "Hair Coloring",
    "Facial Treatments",
    "Bridal Package",
    "Makeup",
    "Spa Treatment",
  ];

  const availableTimes = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
  ];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleConfirmBooking = async () => {
    setIsSubmitting(true);
    setShowModal(false);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setBookingSuccess(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
      preferredDate: "",
      preferredTime: "",
    });
    setBookingSuccess(false);
    setFormStep(1);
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

  if (bookingSuccess) {
    return (
      <section className="min-h-screen bg-neutral-950 flex items-center justify-center px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
              <Check className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
              Booking Successful!
            </h2>
            <p className="text-gray-300 text-lg mb-6">
              Thank you for booking with us. We look forward to welcoming you to
              our salon.
            </p>
            <div className="p-4 bg-white/5 rounded-lg text-sm text-white/60 mb-8">
              A confirmation email has been sent to {formData.email}
            </div>
            <button
              onClick={resetForm}
              className="bg-white text-black px-8 py-4 font-medium hover:bg-gray-100 transition-colors"
            >
              Return to Home
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-neutral-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Salon Interior"
          className="w-full h-full object-cover opacity-20"
          height={1080}
          width={1920}
          priority
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="relative z-10 py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-serif font-light text-white mb-6">
              Begin Your Journey
            </h1>
            <div className="flex justify-center items-center mb-8">
              <div className="h-px bg-white/20 w-16"></div>
              <Sparkles className="mx-6 w-6 h-6 text-white" />
              <div className="h-px bg-white/20 w-16"></div>
            </div>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              Let&#39;s create something beautiful together. Share your vision
              and we&#39;ll craft the perfect experience for you.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-16 items-start">
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-serif text-white mb-8">
                  Visit Our Studio
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-white mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Location</p>
                      <p className="text-gray-300">
                        123 Beauty Street
                        <br />
                        Mysuru, Karnataka 570001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-white mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Call Us</p>
                      <p className="text-gray-300">+91 99999 12345</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-white mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Email</p>
                      <p className="text-gray-300">hello@premiumsalon.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-white mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Hours</p>
                      <p className="text-gray-300">
                        Mon - Sat: 9:00 AM - 8:00 PM
                        <br />
                        Sunday: 10:00 AM - 6:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <p className="text-white font-medium mb-4">Follow Us</p>
                  <div className="flex space-x-4">
                    <Instagram className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                    <Facebook className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                    <Twitter className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/10">
                <h3 className="text-3xl font-serif text-white mb-8">
                  Book Your Experience
                </h3>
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
                    <span className="text-xs mt-2 text-white/70">
                      Date & Time
                    </span>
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
                    <span className="text-xs mt-2 text-white/70">
                      Your Info
                    </span>
                  </div>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  {formStep === 1 && (
                    <div className="space-y-8">
                      <h2 className="text-2xl  text-white font-serif font-medium mb-6">
                        Select a Service
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {services.map((service) => (
                          <div
                            key={service}
                            className={`p-4 text-white rounded-lg border ${
                              formData.service === service
                                ? "border-white bg-white/20"
                                : "border-white/20 hover:border-white/50"
                            } cursor-pointer transition-all duration-300`}
                            onClick={() =>
                              setFormData({ ...formData, service })
                            }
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
                                  Expert {service.toLowerCase()} services for
                                  all types and occasions.
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-end mt-8">
                        <button
                          type="button"
                          onClick={() => setFormStep(2)}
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

                  {formStep === 2 && (
                    <div className="space-y-8">
                      <h2 className=" text-white text-2xl font-serif font-medium mb-6">
                        Select Date & Time
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label className="block text-white/80 mb-2 flex items-center">
                            <Calendar className="w-5 h-5 mr-2" />
                            Date
                          </label>
                          <input
                            type="date"
                            name="preferredDate"
                            value={formData.preferredDate}
                            onChange={handleInputChange}
                            min={getTomorrowDate()}
                            max={getMaxDate()}
                            className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-white/50 text-white"
                            required
                          />
                        </div>

                        <div className="space-y-3">
                          <label className="block text-white/80 mb-2 flex items-center">
                            <Clock className="w-5 h-5 mr-2" />
                            Time
                          </label>
                          <select
                            name="preferredTime"
                            value={formData.preferredTime}
                            onChange={handleInputChange}
                            className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-white/50 text-white appearance-none"
                            required
                          >
                            <option
                              value=""
                              disabled
                              className="bg-neutral-900"
                            >
                              Select a time
                            </option>
                            {availableTimes.map((time) => (
                              <option
                                key={time}
                                value={time}
                                className="bg-neutral-900"
                              >
                                {time}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex justify-between mt-8">
                        <button
                          type="button"
                          onClick={() => setFormStep(1)}
                          className="px-6 py-3 border border-white/20 rounded-md text-white hover:bg-white/10 transition-colors"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormStep(3)}
                          disabled={
                            !formData.preferredDate || !formData.preferredTime
                          }
                          className={`flex items-center px-8 py-3 rounded-md font-serif transition-all duration-300 ${
                            formData.preferredDate && formData.preferredTime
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

                  {formStep === 3 && (
                    <div className="space-y-6">
                      <h2 className="text-white text-2xl font-serif font-medium mb-6">
                        Your Information
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

                      <div className="space-y-2">
                        <label className="block text-white/80 mb-2">
                          Special Requests (Optional)
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Describe your dream look, any inspirations, or special requests..."
                          className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-white/50 text-white h-28"
                        />
                      </div>

                      <div className="flex justify-between mt-8">
                        <button
                          type="button"
                          onClick={() => setFormStep(2)}
                          className="px-6 py-3 border border-white/20 rounded-md text-white hover:bg-white/10 transition-colors"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={
                            !formData.name ||
                            !formData.phone ||
                            !formData.email ||
                            isSubmitting
                          }
                          className={`flex items-center px-8 py-3 rounded-md font-serif transition-all duration-300 ${
                            formData.name &&
                            formData.phone &&
                            formData.email &&
                            !isSubmitting
                              ? "bg-white text-black hover:bg-white/90"
                              : "bg-white/30 text-white/50 cursor-not-allowed"
                          }`}
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-6 h-6 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                              <span className="ml-2">Sending...</span>
                            </>
                          ) : (
                            <>
                              <span>Book Appointment</span>
                              <ArrowRight className="ml-2 w-4 h-4" />
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-gray-400 text-sm text-center mt-4">
                        *This is a demo form - no actual booking will be made
                      </p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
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
                <span className="font-medium">{formData.preferredDate}</span>
              </div>
              <div className="flex justify-between p-3 border-b border-white/10">
                <span className="text-white/70">Time:</span>
                <span className="font-medium">{formData.preferredTime}</span>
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
    </section>
  );
};

export default ContactUs;
