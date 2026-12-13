
import React, { Component } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default class Sign extends Component {
  constructor(props) {
    super(props);

    this.state = {
      showPassword: false,
    };
  }

  togglePassword = () => {
    this.setState({
      showPassword: !this.state.showPassword,
    });
  };

  render() {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

        <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

          {/* Left Side */}
          <div className="hidden md:flex flex-col justify-between p-12 text-white bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-600">

            <h2 className="text-3xl font-bold">◇ WebApp</h2>

            <div>
              <h1 className="text-4xl font-bold mb-4">
                Welcome Back!
              </h1>

              <p className="text-blue-100 text-lg mb-8">
                Sign in to continue your journey with us.
              </p>

              <div className="bg-white/10 rounded-2xl p-8 text-center">
                <div className="text-8xl mb-4">💻</div>

                <h3 className="text-xl font-semibold">
                  Secure Login
                </h3>

                <p className="text-blue-100 mt-2">
                  Your account is safe with us.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                "Access your dashboard",
                "Manage your account",
                "Stay connected always",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={22} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Side */}
          <div className="p-8 sm:p-12 lg:p-16">

            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-900">
                Sign In
              </h1>

              <p className="text-slate-500 mt-3">
                Enter your email and password to sign in
              </p>
            </div>

            <form className="space-y-6">

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    className="absolute left-4 top-4 text-slate-400"
                    size={20}
                  />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    className="absolute left-4 top-4 text-slate-400"
                    size={20}
                  />

                  <input
                    type={this.state.showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                    className="w-full pl-12 pr-12 py-3 border border-slate-300 rounded-xl outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={this.togglePassword}
                    className="absolute right-4 top-4 text-slate-400"
                  >
                    {this.state.showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember */}
              <div className="flex items-center justify-between text-sm">

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="accent-blue-600"
                  />
                  Remember me
                </label>

                <Link
                  to="/forgot-password"
                  className="text-blue-600 font-medium"
                >
                  Forgot password?
                </Link>

              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
              >
                Sign In
                <ArrowRight size={20} />
              </button>

            </form>

            {/* Register */}
            <p className="text-center text-slate-500 mt-8">
              Don't have an account?

              <Link
                to="/signup"
                className="text-blue-600 font-semibold ml-1"
              >
                Sign Up
              </Link>
            </p>

          </div>
        </div>
      </div>
    );
  }
}

