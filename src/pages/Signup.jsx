import { useState } from "react";
import { useDispatch } from "react-redux";
import { signupUser } from "../redux/slices/authSlice";
import { useNavigate, Link } from "react-router-dom";
import Input from "../components/atoms/Input";
import Button from "../components/atoms/Button";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignup = async () => {
    await dispatch(signupUser({ email, password }));
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-100 px-4">

      {/* CARD */}
      <div className="w-full max-w-md bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-8 border border-gray-100">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Create Account
        </h2>

        <p className="text-sm text-gray-500 text-center mt-2 mb-6">
          Start managing your tasks efficiently 🚀
        </p>

        {/* INPUTS */}
        <div className="space-y-4">
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* BUTTON */}
        <Button
          onClick={handleSignup}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Sign Up
        </Button>

        {/* LOGIN LINK */}
        <p className="text-sm text-center mt-5 text-gray-600">
          Already have an account?{" "}
          <Link className="text-blue-600 font-medium hover:underline" to="/login">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}