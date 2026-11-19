import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { FieldInput } from "../components/ui/field-input";
import { emailSchema, mobileSchema, nameSchema, passwordSchema, validateField } from "../lib/validation";
export default function Register() {
  const [notice, setNotice] = useState(false);
  const form = useForm({ defaultValues: { name: "", email: "", mobile: "", password: "" }, onSubmit: async () => setNotice(true) });
  return (
    <>
      <p className="eyebrow mb-4">CREATE ACCOUNT</p>
      <h1 className="subtitle mb-3">Get started for free</h1>
      <p className="mb-8 text-sm text-slate-500">Just a few details and you're on your way.</p>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void form.handleSubmit();
        }}
        className="space-y-4"
      >
        <form.Field name="name" validators={{ onBlur: ({ value }) => validateField(nameSchema, value) }} children={(f) => <FieldInput name={f.name} label="Full name" placeholder="Alex Morgan" maxLength={60} autoComplete="name" value={f.state.value} onChange={(e) => f.handleChange(e.target.value)} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />} />
        <form.Field name="email" validators={{ onBlur: ({ value }) => validateField(emailSchema, value) }} children={(f) => <FieldInput name={f.name} label="Email" type="email" maxLength={120} autoComplete="email" placeholder="you@example.com" value={f.state.value} onChange={(e) => f.handleChange(e.target.value)} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />} />
        <form.Field name="mobile" validators={{ onBlur: ({ value }) => validateField(mobileSchema, value) }} children={(f) => <FieldInput name={f.name} label="Mobile" type="tel" maxLength={14} autoComplete="tel" placeholder="9876543210" value={f.state.value} onChange={(e) => f.handleChange(e.target.value)} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />} />
        <form.Field name="password" validators={{ onBlur: ({ value }) => validateField(passwordSchema, value) }} children={(f) => <FieldInput name={f.name} label="Password" type="password" maxLength={72} autoComplete="new-password" hint="8+ characters, uppercase, lowercase and a number" value={f.state.value} onChange={(e) => f.handleChange(e.target.value)} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />} />
        <Button type="submit" className="mt-2 w-full">
          Create account
        </Button>
      </form>
      {notice ? (
        <p role="status" className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          Registration UI demo only. No account was created; connect a backend first.
        </p>
      ) : null}
      <p className="mt-7 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-violet-700">
          Sign in
        </Link>
      </p>
    </>
  );
}
