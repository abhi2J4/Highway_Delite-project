import React, { useState } from "react";

const Signin: React.FC = () => {
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    keepLoggedIn: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLInputElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleResendOtp = () => {
    alert("OTP Resent ✅");
    // TODO: API call for resend OTP
  };

  const handleSignin = () => {
    if (!formData.email || !formData.otp) {
      alert("Please fill all fields!");
      return;
    }
    // TODO: API call for login
    alert("Signed In Successfully 🎉");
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
        <h1 className="text-3xl font-bold mb-2">Sign in</h1>
        <p className="text-gray-500 mb-6 text-center">
          Please login to continue to your account.
        </p>

        {/* Form */}
        <div className="w-full max-w-sm">
          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 mb-3 border rounded-lg"
          />

          {/* OTP */}
          <div className="flex items-center gap-2 mb-3">
            <input
              type="text"
              name="otp"
              placeholder="OTP"
              value={formData.otp}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            />
            <button
              onClick={handleResendOtp}
              className="text-blue-500 text-sm font-semibold"
            >
              Resend OTP
            </button>
          </div>

          {/* Keep me logged in */}
          <div className="flex items-center gap-2 mb-4">
            <input
            placeholder="checkbox"
              type="checkbox"
              name="keepLoggedIn"
              checked={formData.keepLoggedIn}
              onChange={handleChange}
              className="w-4 h-4"
            />
            <label className="text-sm text-gray-600">Keep me logged in</label>
          </div>

          {/* Sign In Button */}
          <button
            onClick={handleSignin}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold"
          >
            Sign In
          </button>

          {/* Sign up link */}
          <p className="text-center text-sm mt-4">
            Need an account?{" "}
            <a href="#" className="text-blue-500 font-semibold">
              Create one
            </a>
          </p>
        </div>
      </div>

      {/* Right Section (Image) */}
      <div className="w-full md:w-1/2 h-64 md:h-full">
        <img
          src="https://wallpapercave.com/wp/wp10252547.jpg"
          alt="Signin Visual"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Signin;
