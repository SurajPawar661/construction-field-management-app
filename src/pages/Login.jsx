import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLock, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    if (email !== "test@test.com" || password !== "123456") {
      setError("Invalid email or password");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      navigate("/projects");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-md items-center justify-center">
        <form
          onSubmit={handleLogin}
          className="w-full border border-slate-200 bg-white p-6 shadow-lg sm:p-8"
        >
          <h1 className="mb-2 text-2xl font-semibold text-slate-900">
            Construction Field Management
          </h1>
          <p className="mb-8 text-sm text-slate-600">
            Sign in to continue to your project dashboard
          </p>

          {/* EMAIL */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email
            </label>

            <div className="flex items-center border border-slate-300 bg-white transition-all duration-200 ease-in-out focus-within:border-blue-600">
              <span className="px-3 text-slate-500">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-0 px-3 py-2.5 text-sm text-slate-900 outline-none"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>

            <div className="flex items-center border border-slate-300 bg-white transition-all duration-200 ease-in-out focus-within:border-blue-600">
              <span className="px-3 text-slate-500">
                <FontAwesomeIcon icon={faLock} />
              </span>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-0 px-3 py-2.5 text-sm text-slate-900 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-3 text-slate-500"
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
            </div>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <p className="mb-4 text-sm text-red-500">{error}</p>
          )}

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center bg-blue-600 px-4 py-2.5 text-sm font-medium text-white rounded-none transition-all duration-200 ease-in-out hover:bg-blue-700 disabled:opacity-70"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;