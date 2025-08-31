import React, { useState } from "react";

const Signup: React.FC = () => {
  const [step, setStep] = useState<"form" | "otp">("form");
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    email: "",
    otp: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGetOtp = () => {
    if (!formData.name || !formData.dob || !formData.email) {
      alert("Please fill all fields!");
      return;
    }
    // TODO: API to send OTP
    setStep("otp");
  };

  const handleSignup = () => {
    if (!formData.otp) {
      alert("Please enter OTP!");
      return;
    }
    // TODO: API to verify OTP
    alert("Signup Successful 🎉");
  };

  return (
    <div className="flex flex-col md:flex-row h-screen">
      {/* Left Section (Form) */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 bg-white p-6 md:p-10 shadow-lg">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-2xl">🔆</span>
          <h2 className="text-xl font-bold">HD</h2>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-2">Sign up</h1>
        <p className="text-gray-500 mb-6 text-center">
          Sign up to enjoy the feature of HD
        </p>

        {/* Form */}
        <div className="w-full max-w-sm">
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 mb-3 border rounded-lg"
          />

          {/* DOB */}
          <input
          placeholder="data"
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="w-full p-3 mb-3 border rounded-lg"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 mb-3 border rounded-lg"
          />

          {/* OTP (only in step 2) */}
          {step === "otp" && (
            <input
              type="text"
              name="otp"
              placeholder="OTP"
              value={formData.otp}
              onChange={handleChange}
              className="w-full p-3 mb-3 border rounded-lg"
            />
          )}

          {/* Buttons */}
          {step === "form" ? (
            <button
              onClick={handleGetOtp}
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold"
            >
              Get OTP
            </button>
          ) : (
            <button
              onClick={handleSignup}
              className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold"
            >
              Sign up
            </button>
          )}

          {/* Sign in link */}
          <p className="text-center text-sm mt-4">
            Already have an account?{" "}
            <a href="#" className="text-blue-500 font-semibold">
              Sign in
            </a>
          </p>
        </div>
      </div>

      {/* Right Section (Image) */}
      <div className="w-full md:w-1/2 h-64 md:h-full">
        <img
          src="https://wallpapercave.com/wp/wp10252547.jpg"
          alt="Signup Visual"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Signup;
