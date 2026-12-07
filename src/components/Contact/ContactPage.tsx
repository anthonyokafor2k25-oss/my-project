
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Mountain,
  MapPin,
  Phone,
  Clock,
  Trophy,
  BadgeCheck,
  PackageCheck,
  Headset,
} from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<ContactErrors>({});
  const [generalError, setGeneralError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Handle input changes
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setGeneralError("");
    setSuccessMessage("");
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: ContactErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (/\d/.test(formData.name)) {
      newErrors.name = "Your name cannot contain numbers.";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setGeneralError("");
    setSuccessMessage("");

    const isValid = validateForm();

    if (!isValid) {
      setGeneralError("Please correct the errors in the form.");
      return;
    }

    // Clear fields only after successful validation
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setErrors({});

    setSuccessMessage(
      "Your message has been submitted successfully!"
    );
  };

  const inputClass =
    "w-full rounded-lg border border-[#BFBFBF] px-6 py-5 text-sm outline-none transition focus:border-[#B88E2F]";

  return (
    <>
      {/* Contact Banner */}
      <section className="relative flex h-75 items-center justify-center overflow-hidden sm:h-87.5">
        <div className="absolute inset-0">
          <img
            src="/Image/hero.png"
            alt="Contact banner"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-white/55 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 text-center">
          <Mountain
            size={42}
            strokeWidth={1.8}
            className="mx-auto mb-3 text-[#B88E2F]"
          />

          <h1 className="text-4xl font-medium text-black sm:text-5xl">
            Contact
          </h1>

          <div className="mt-4 flex items-center justify-center gap-3 text-base">
            <Link
              to="/"
              className="font-semibold text-black hover:text-[#B88E2F]"
            >
              Home
            </Link>

            <span className="text-xl">›</span>

            <span className="text-gray-700">Contact</span>
          </div>
        </div>
      </section>

      {/* Get In Touch Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">

        {/* Heading */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl font-semibold text-black">
            Get In Touch With Us
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#9F9F9F]">
            For More Information About Our Product & Services.
            Please Feel Free To Drop Us An Email. Our Staff
            Always Be There To Help You Out. Do Not Hesitate!
          </p>
        </div>

        {/* Contact Information + Form */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-14 md:grid-cols-[0.8fr_1.5fr] lg:gap-20">

          {/* Left Side - Contact Information */}
          <div className="space-y-10">

            {/* Address */}
            <div className="flex items-start gap-5">
              <MapPin
                size={24}
                fill="currentColor"
                className="mt-1 shrink-0"
              />

              <div>
                <h3 className="mb-2 text-xl font-semibold">
                  Address
                </h3>

                <p className="max-w-50 text-sm leading-6">
                  236 5th SE Avenue, New York NY10000, United States
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-5">
              <Phone
                size={23}
                fill="currentColor"
                className="mt-1 shrink-0"
              />

              <div>
                <h3 className="mb-2 text-xl font-semibold">
                  Phone
                </h3>

                <p className="text-sm leading-6">
                  Mobile: 08068194906
                </p>
              </div>
            </div>

            {/* Working Time */}
            <div className="flex items-start gap-5">
              <Clock
                size={23}
                fill="currentColor"
                className="mt-1 shrink-0"
              />

              <div>
                <h3 className="mb-2 text-xl font-semibold">
                  Working Time
                </h3>

                <p className="text-sm leading-6">
                  Monday-Friday: 9:00 - 22:00
                  <br />
                  Saturday-Sunday: 9:00 - 21:00
                </p>
              </div>
            </div>

          </div>

          {/* Right Side - Contact Form */}
          <div>
            <form onSubmit={handleSubmit} noValidate>

              {/* Name */}
              <div className="mb-7">
                <label className="mb-4 block text-sm font-medium">
                  Your name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Abc"
                  className={inputClass}
                />

                {errors.name && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="mb-7">
                <label className="mb-4 block text-sm font-medium">
                  Email address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Abc@def.com"
                  className={inputClass}
                />

                {errors.email && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div className="mb-7">
                <label className="mb-4 block text-sm font-medium">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="This is an optional"
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div className="mb-8">
                <label className="mb-4 block text-sm font-medium">
                  Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Hi! I'd like to ask about"
                  className={`${inputClass} resize-none`}
                />

                {errors.message && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Error Notification */}
              {generalError && (
                <p
                  role="alert"
                  className="mb-5 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  {generalError}
                </p>
              )}

              {/* Success Notification */}
              {successMessage && (
                <p
                  role="status"
                  className="mb-5 rounded border border-green-200 bg-green-50 p-3 text-sm text-green-700"
                >
                  {successMessage}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-md bg-[#B88E2F] px-10 py-4 text-sm text-white transition hover:bg-[#967326] sm:w-47.5"
              >
                Submit
              </button>

            </form>
          </div>

        </div>
      </section>

      
      {/* BENEFITS SECTION */}
      <section className="w-full bg-[#F9F1E7] px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* HIGH QUALITY */}
          <div className="flex items-center gap-4">
            <Trophy size={48} strokeWidth={1.8} className="shrink-0 text-[#292929]" />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                High Quality
              </h3>
              <p className="text-sm text-gray-500">
                crafted from top materials
              </p>
            </div>
          </div>

          {/* WARRANTY */}
          <div className="flex items-center gap-4">
            <BadgeCheck size={48} strokeWidth={1.8} className="shrink-0 text-[#292929]" />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                Warranty Protection
              </h3>
              <p className="text-sm text-gray-500">
                Over 2 years
              </p>
            </div>
          </div>

          {/* FREE SHIPPING */}
          <div className="flex items-center gap-4">
            <PackageCheck size={48} strokeWidth={1.8} className="shrink-0 text-[#292929]" />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                Free Shipping
              </h3>
              <p className="text-sm text-gray-500">
                Order over 150 $
              </p>
            </div>
          </div>

          {/* SUPPORT */}
          <div className="flex items-center gap-4">
            <Headset size={48} strokeWidth={1.8} className="shrink-0 text-[#292929]" />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                24 / 7 Support
              </h3>
              <p className="text-sm text-gray-500">
                Dedicated support
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Contact;
