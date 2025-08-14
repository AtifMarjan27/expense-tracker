import { useState, useRef } from "react";
import { Eye, EyeOff, Upload } from "lucide-react";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [profilePreview, setProfilePreview] = useState(
    "https://cdn-icons-png.flaticon.com/512/847/847969.png"
  );
  const [profileFile, setProfileFile] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePreview(URL.createObjectURL(file));
      setProfileFile(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!profileFile) {
      alert("Please upload a profile picture.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("profilePicture", profileFile);

      const res = await fetch("http://localhost:3000/user/signup", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        alert(data.message || "Signup successful!");
        window.location.href = "/login";
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex bg-[#C7D2FE]">
      {/* Left: Signup Form */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-8">
        <div className="p-8 w-full max-w-md bg-[#C7D2FE] rounded-2xl ">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Create an Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name + Email */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full border border-gray-300 bg-[#C7D2FE] rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#3B82F6] outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-gray-300 bg-[#C7D2FE] rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#3B82F6] outline-none"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-gray-300 bg-[#C7D2FE] rounded-lg px-4 py-2 pr-10 focus:ring-2 focus:ring-[#3B82F6] outline-none"
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-2.5 text-gray-500 hover:text-[#3B82F6]"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Profile Picture */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Picture <span className="text-red-500">*</span>
              </label>
              <div
                onClick={() => fileInputRef.current.click()}
                className="cursor-pointer relative w-20 h-20"
              >
                <img
                  src={profilePreview}
                  alt="Profile Preview"
                  className="w-20 h-20 rounded-full object-cover border"
                />
                <div className="absolute bottom-0 left-0 bg-gradient-to-r from-blue-500 to-indigo-600 p-1 rounded-full border border-white">
                  <Upload size={14} className="text-white" />
                </div>
              </div>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                className="hidden"
                onChange={handleImageChange}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 rounded-lg hover:from-indigo-600 hover:to-blue-500 transition font-medium"
            >
              Sign Up
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-600 mt-5">
            Already have an account?{" "}
            <a href="/login" className="text-[#3B82F6] font-semibold hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>

      {/* Right: Branding */}
      <div className="hidden lg:flex w-1/2 bg-[#C7D2FE] flex-col justify-center items-center text-center p-8">
        <h1 className="text-4xl font-bold text-[#3B82F6] mb-4">
          Expense Tracker
        </h1>
        <p className="text-lg text-gray-700 max-w-md mb-6">
          Track your income, control your spending, and reach your financial
          goals with ease.
        </p>
        <img
          src="https://cdn-icons-png.flaticon.com/512/2331/2331970.png"
          alt="Expense Tracker Illustration"
          className="w-64 h-64 object-contain"
        />
      </div>
    </div>
  );
};

export default Signup;
