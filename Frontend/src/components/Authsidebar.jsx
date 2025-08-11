import { useState } from "react";
import { X, User, Lock, Key } from "lucide-react";

export default function AuthSidebar({ isOpen, onClose }) {
  const [view, setView] = useState("login");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`${view} form submitted`);
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-500 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Background overlay with lighter transparency */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        onClick={onClose}
        style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }} // light transparent black
      ></div>

      {/* Sidebar */}
      <div
        className={`absolute top-0 right-0 h-full w-[23rem] bg-white shadow-lg transform transition-all duration-500
        ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
      >
        {/* Header */}
        <div className="flex items-center p-4">
          <button
            type="button"
            onClick={onClose}
            className="ml-auto text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 pb-6 overflow-y-auto h-[calc(100%-3rem)]">
          <form onSubmit={handleSubmit}>
            {view === "login" && (
              <>
                <header className="text-center mb-6">
                  <h2 className="text-lg font-semibold">Welcome Back!</h2>
                  <p className="text-sm text-gray-500">
                    Login to manage your account.
                  </p>
                </header>

                {/* Email */}
                <div className="mb-4">
                  <div className="flex items-center border rounded">
                    <span className="p-2 text-gray-500">
                      <User size={16} />
                    </span>
                    <input
                      type="email"
                      placeholder="Email"
                      required
                      className="flex-1 p-2 outline-none"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="mb-4">
                  <div className="flex items-center border rounded">
                    <span className="p-2 text-gray-500">
                      <Lock size={16} />
                    </span>
                    <input
                      type="password"
                      placeholder="Password"
                      required
                      className="flex-1 p-2 outline-none"
                    />
                  </div>
                </div>

                {/* Forgot Password */}
                <div className="flex justify-end mb-4">
                  <button
                    type="button"
                    onClick={() => setView("forgot")}
                    className="text-xs text-gray-500 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-400 text-black py-2 rounded hover:bg-yellow-500 transition"
                >
                  Login
                </button>

                <div className="text-center my-4">
                  <span className="text-sm text-gray-500">
                    Do not have an account?{" "}
                  </span>
                  <button
                    type="button"
                    onClick={() => setView("signup")}
                    className="text-sm text-gray-700 hover:underline"
                  >
                    Signup
                  </button>
                </div>
              </>
            )}

            {view === "signup" && (
              <>
                <header className="text-center mb-6">
                  <h2 className="text-lg font-semibold">Welcome to Electro.</h2>
                  <p className="text-sm text-gray-500">
                    Fill out the form to get started.
                  </p>
                </header>

                {/* Email */}
                <div className="mb-4">
                  <div className="flex items-center border rounded">
                    <span className="p-2 text-gray-500">
                      <User size={16} />
                    </span>
                    <input
                      type="email"
                      placeholder="Email"
                      required
                      className="flex-1 p-2 outline-none"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="mb-4">
                  <div className="flex items-center border rounded">
                    <span className="p-2 text-gray-500">
                      <Lock size={16} />
                    </span>
                    <input
                      type="password"
                      placeholder="Password"
                      required
                      className="flex-1 p-2 outline-none"
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="mb-4">
                  <div className="flex items-center border rounded">
                    <span className="p-2 text-gray-500">
                      <Key size={16} />
                    </span>
                    <input
                      type="password"
                      placeholder="Confirm Password"
                      required
                      className="flex-1 p-2 outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-400 text-black py-2 rounded hover:bg-yellow-500"
                >
                  Get Started
                </button>

                <div className="text-center my-4">
                  <span className="text-sm text-gray-500">
                    Already have an account?{" "}
                  </span>
                  <button
                    type="button"
                    onClick={() => setView("login")}
                    className="text-sm text-gray-700 hover:underline"
                  >
                    Login
                  </button>
                </div>
              </>
            )}

            {view === "forgot" && (
              <>
                <header className="text-center mb-6">
                  <h2 className="text-lg font-semibold">Recover Password</h2>
                  <p className="text-sm text-gray-500">
                    Enter your email address and an email with instructions will
                    be sent to you.
                  </p>
                </header>

                <div className="mb-4">
                  <div className="flex items-center border rounded">
                    <span className="p-2 text-gray-500">
                      <User size={16} />
                    </span>
                    <input
                      type="email"
                      placeholder="Your email"
                      required
                      className="flex-1 p-2 outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-400 text-black py-2 rounded hover:bg-yellow-500"
                >
                  Recover Password
                </button>

                <div className="text-center my-4">
                  <span className="text-sm text-gray-500">
                    Remember your password?{" "}
                  </span>
                  <button
                    type="button"
                    onClick={() => setView("login")}
                    className="text-sm text-gray-700 hover:underline"
                  >
                    Login
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
