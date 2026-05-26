import { useState } from "react";
import { useNavigate } from "react-router";

import ChekBox from "../../../utils/Chekbox";
import Input from "../../../utils/Input";
import P from "../../../utils/P";

import { useLogin } from "../../../hooks/useLogin";

const Login = () => {
  const navigate = useNavigate();

  const { handleLogin, error } = useLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const success = handleLogin(email, password);

    if (success) {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">
        <div className="hidden lg:flex flex-col justify-center bg-slate-900 text-white p-12">
          <h1 className="text-5xl font-bold mb-4">Todo App</h1>

          <P size="lg" color="primary">
            Organize your tasks, boost productivity, and stay focused on what
            matters most.
          </P>
        </div>

        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-slate-800">Welcome</h2>

            <p className="text-slate-500 mt-2">
              Sign in to continue managing your tasks.
            </p>
          </div>

          <form className="space-y-5" onSubmit={onSubmit}>
            <Input
              name="Email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              name="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <div className="flex items-center justify-between text-sm">
              <ChekBox name="Remember me" />

              <button
                type="button"
                className="text-slate-900 font-medium hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
