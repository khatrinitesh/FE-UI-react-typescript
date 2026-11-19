import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { FieldInput } from "../components/ui/field-input";
import { emailSchema, validateField } from "../lib/validation";
export default function Login() {
  const [notice, setNotice] = useState(false);
  const form = useForm({
    defaultValues: { email: "", password: "" },
    onSubmit: async () => {
      setNotice(true);
    },
  });
  return (
    <>
      <p className="eyebrow mb-4">WELCOME BACK</p>
      <h1 className="subtitle mb-3">Sign in to your account</h1>
      <p className="mb-9 text-sm text-slate-500">Enter your details to continue.</p>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void form.handleSubmit();
        }}
        className="space-y-5"
      >
        <form.Field name="email" validators={{ onBlur: ({ value }) => validateField(emailSchema, value) }} children={(f) => <FieldInput name={f.name} label="Email address" type="email" placeholder="you@example.com" maxLength={120} autoComplete="email" value={f.state.value} onChange={(e) => f.handleChange(e.target.value)} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />} />
        <form.Field name="password" validators={{ onBlur: ({ value }) => (!value ? "Password is required" : undefined) }} children={(f) => <FieldInput name={f.name} label="Password" type="password" placeholder="Enter your password" autoComplete="current-password" value={f.state.value} onChange={(e) => f.handleChange(e.target.value)} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />} />
        <Button type="submit" className="w-full">
          Sign in
        </Button>
      </form>
      {notice ? (
        <p role="status" className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          Login UI demo only. Connect a real authentication provider to enable sign-in.
        </p>
      ) : null}
      <p className="mt-8 text-center text-sm text-slate-500">
        New here?{" "}
        <Link to="/register" className="font-bold text-violet-700">
          Create an account
        </Link>
      </p>
    </>
  );
}
