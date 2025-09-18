import React, { useState } from "react";
import axios from 'axios'

export default function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try{
        const res = axios.post('http://localhost:4000/signUp' , form)
        console.log("Data Submitted Successfully" , res)
    }
    catch(err){
        console.log(err)
    }
    console.log("Form Submitted:", form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-slate-800">Signup Form</h2>

        <form onSubmit={handleSubmit}>
          <label className="block mb-2">
            <span className="text-sm text-slate-700">Full name</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border p-2 border-slate-300"
              placeholder="Your full name"
            />
          </label>

          <label className="block mb-2">
            <span className="text-sm text-slate-700">Email</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border p-2 border-slate-300"
              placeholder="you@example.com"
            />
          </label>

          <label className="block mb-4">
            <span className="text-sm text-slate-700">Password</span>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border p-2 border-slate-300"
              placeholder="Enter your password"
            />
          </label>

          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-slate-800 text-white font-medium hover:opacity-95"
          >
            Sign up
          </button>
        </form>
      </div>
    </div>
  );
}