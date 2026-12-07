
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../../context/useShop";

import {
  Mountain,
  Trophy,
  BadgeCheck,
  PackageCheck,
  Headset,
} from "lucide-react";

interface FormData {
  firstName: string;
  lastName: string;
  companyName: string;
  country: string;
  streetAddress: string;
  city: string;
  province: string;
  zipCode: string;
  phone: string;
  email: string;
  additionalInfo: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

function CheckoutPage() {
  const { cartItems, removeFromCart } = useShop();

  const [paymentMethod, setPaymentMethod] = useState("bank");

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    companyName: "",
    country: "",
    streetAddress: "",
    city: "",
    province: "",
    zipCode: "",
    phone: "",
    email: "",
    additionalInfo: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [generalError, setGeneralError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    `₦${price.toLocaleString("en-NG")}`;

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
    const newErrors: FormErrors = {};

    const requiredFields: (keyof FormData)[] = [
      "firstName",
      "lastName",
      "country",
      "streetAddress",
      "city",
      "province",
      "zipCode",
      "phone",
      "email",
      "additionalInfo",
    ];

    requiredFields.forEach((field) => {
      if (!formData[field].trim()) {
        newErrors[field] = "This field is required.";
      }
    });

    // First name validation
    if (
      formData.firstName.trim() &&
      /\d/.test(formData.firstName)
    ) {
      newErrors.firstName = "Name cannot contain numbers.";
    }

    // Last name validation
    if (
      formData.lastName.trim() &&
      /\d/.test(formData.lastName)
    ) {
      newErrors.lastName = "Name cannot contain numbers.";
    }

    // Email validation
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Phone validation
    if (formData.phone.trim()) {
      if (!/^\d+$/.test(formData.phone)) {
        newErrors.phone = "Phone number must contain digits only.";
      } else if (!formData.phone.startsWith("0")) {
        newErrors.phone = "Phone number must start with 0.";
      } else if (formData.phone.length !== 11) {
        newErrors.phone = "Phone number must contain exactly 11 digits.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit order
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setGeneralError("");
    setSuccessMessage("");

    const isValid = validateForm();

    if (!isValid) {
      setGeneralError("Please correct the errors in the form.");
      return;
    }

    if (cartItems.length === 0) {
      setGeneralError(
        "Your cart is empty. Please add products before placing an order."
      );
      return;
    }

    // Clear cart after successful validation
    cartItems.forEach((item) => {
      removeFromCart(item.id);
    });

    // Clear form fields after successful order
    setFormData({
      firstName: "",
      lastName: "",
      companyName: "",
      country: "",
      streetAddress: "",
      city: "",
      province: "",
      zipCode: "",
      phone: "",
      email: "",
      additionalInfo: "",
    });

    setErrors({});
    setGeneralError("");

    setSuccessMessage("Your order has been successfully placed!");
  };

  const inputClass =
    "w-full border border-gray-300 px-4 py-3 outline-none transition focus:border-black";

  const labelClass = "mb-2 block text-sm font-medium";

  const renderError = (field: keyof FormData) => {
    if (!errors[field]) return null;

    return (
      <p className="mt-1 text-sm text-red-600">
        {errors[field]}
      </p>
    );
  };

  return (
    <>
      {/* Checkout Banner */}
      <section className="relative flex h-75 items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/Image/hero.png"
            alt="Checkout banner"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-white/50" />
        </div>

        <div className="relative z-10 text-center">
          <Mountain size={35} className="mx-auto mb-2" />

          <h1 className="text-4xl font-medium">Checkout</h1>

          <div className="mt-3 flex items-center justify-center gap-3 text-sm">
            <Link to="/" className="font-medium">
              Home
            </Link>

            <span>›</span>

            <span className="text-gray-500">Checkout</span>
          </div>
        </div>
      </section>

      {/* Checkout Content */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-10">
        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">

            {/* Billing Details */}
            <div>
              <h2 className="mb-8 text-3xl font-semibold">
                Billing details
              </h2>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                <div>
                  <label className={labelClass}>
                    First Name *
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={inputClass}
                  />

                  {renderError("firstName")}
                </div>

                <div>
                  <label className={labelClass}>
                    Last Name *
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={inputClass}
                  />

                  {renderError("lastName")}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Company Name (Optional)
                  </label>

                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Country / Region *
                  </label>

                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className={inputClass}
                  />

                  {renderError("country")}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Street Address *
                  </label>

                  <input
                    type="text"
                    name="streetAddress"
                    value={formData.streetAddress}
                    onChange={handleChange}
                    placeholder="House number and street name"
                    className={inputClass}
                  />

                  {renderError("streetAddress")}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Town / City *
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={inputClass}
                  />

                  {renderError("city")}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    State / Province *
                  </label>

                  <input
                    type="text"
                    name="province"
                    value={formData.province}
                    onChange={handleChange}
                    className={inputClass}
                  />

                  {renderError("province")}
                </div>

                <div>
                  <label className={labelClass}>
                    ZIP Code *
                  </label>

                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    className={inputClass}
                  />

                  {renderError("zipCode")}
                </div>

                <div>
                  <label className={labelClass}>
                    Phone *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="08068194906"
                    className={inputClass}
                  />

                  {renderError("phone")}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                  />

                  {renderError("email")}
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Additional Information *
                  </label>

                  <textarea
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Notes about your order..."
                    className={inputClass}
                  />

                  {renderError("additionalInfo")}
                </div>

              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="border-b border-gray-300 pb-6">
                <div className="mb-6 flex justify-between">
                  <h2 className="text-2xl font-semibold">
                    Product
                  </h2>

                  <h2 className="text-2xl font-semibold">
                    Subtotal
                  </h2>
                </div>

                {cartItems.length > 0 ? (
                  cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="mb-5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 object-cover"
                        />

                        <div>
                          <p className="text-sm text-gray-600">
                            {item.name}
                          </p>

                          <p className="text-sm">
                            Qty: {item.quantity}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="py-5 text-gray-500">
                    No products in your cart.
                  </p>
                )}

                <div className="mt-6 flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartSubtotal)}</span>
                </div>

                <div className="mt-4 flex justify-between">
                  <span>Total</span>

                  <span className="text-xl font-semibold">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="py-8">
                <label className="mb-5 flex cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === "bank"}
                    onChange={() => setPaymentMethod("bank")}
                    className="accent-black"
                  />

                  <span className="font-medium">
                    Direct Bank Transfer
                  </span>
                </label>

                {paymentMethod === "bank" && (
                  <p className="mb-6 text-sm leading-7 text-gray-500">
                    Make your payment directly into our bank account.
                    Please use your order reference as the payment
                    reference. Your order will not be processed until
                    the funds have cleared.
                  </p>
                )}

                <label className="mb-5 flex cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="accent-black"
                  />

                  <span className="font-medium">
                    Cash On Delivery
                  </span>
                </label>

                {paymentMethod === "cod" && (
                  <p className="mb-6 text-sm leading-7 text-gray-500">
                    Pay for your order when it is delivered to your
                    address.
                  </p>
                )}

                <p className="mb-8 text-sm leading-7 text-gray-600">
                  Your personal data will be used to process your
                  order and support your experience throughout this
                  website.
                </p>

                {generalError && (
                  <p
                    role="alert"
                    className="mb-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                  >
                    {generalError}
                  </p>
                )}

                {successMessage && (
                  <p
                    role="status"
                    className="mb-4 rounded border border-green-200 bg-green-50 p-3 text-sm text-green-700"
                  >
                    {successMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full border border-black px-8 py-4 font-medium transition hover:bg-black hover:text-white sm:w-auto"
                >
                  Place Order
                </button>
              </div>
            </div>

          </div>
        </form>
      </section>

      {/* Benefits Section */}
      <section className="w-full bg-[#F9F1E7] px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* High Quality */}
          <div className="flex items-center gap-4">
            <Trophy
              size={48}
              strokeWidth={1.8}
              className="shrink-0 text-[#292929]"
            />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                High Quality
              </h3>

              <p className="text-sm text-gray-500">
                crafted from top materials
              </p>
            </div>
          </div>

          {/* Warranty */}
          <div className="flex items-center gap-4">
            <BadgeCheck
              size={48}
              strokeWidth={1.8}
              className="shrink-0 text-[#292929]"
            />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                Warranty Protection
              </h3>

              <p className="text-sm text-gray-500">
                Over 2 years
              </p>
            </div>
          </div>

          {/* Free Shipping */}
          <div className="flex items-center gap-4">
            <PackageCheck
              size={48}
              strokeWidth={1.8}
              className="shrink-0 text-[#292929]"
            />

            <div>
              <h3 className="text-lg font-semibold text-[#292929]">
                Free Shipping
              </h3>

              <p className="text-sm text-gray-500">
                Order over 150 $
              </p>
            </div>
          </div>

          {/* Support */}
          <div className="flex items-center gap-4">
            <Headset
              size={48}
              strokeWidth={1.8}
              className="shrink-0 text-[#292929]"
            />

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

export default CheckoutPage;
