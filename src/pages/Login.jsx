import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginUser } from "../redux/slices/authSlice";
import { useNavigate, Link } from "react-router-dom";
import Input from "../components/atoms/Input";
import Button from "../components/atoms/Button";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    await dispatch(loginUser({ email, password }));
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100 px-4">

      <div className="bg-white/80 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl p-16 w-250 h-50">

        {/* Header */}
        <div className="text-center mb-6">
          
          <p className="text-3xl text-blue-500 mt-1 font-bold">
            LOGIN
          </p>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Button */}
        <div className="mt-6">
          <Button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition duration-200"
          >
            Login
          </Button>
        </div>

        {/* Footer */}
        <p className="text-sm text-center mt-5 text-gray-600">
          Don’t have an account?{" "}
          <Link
            className="text-blue-600 font-medium hover:underline"
            to="/signup"
          >
            Signup
          </Link>
        </p>

      </div>
    </div>
  );
}