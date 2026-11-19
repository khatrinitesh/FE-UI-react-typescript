import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { FieldInput } from "../components/ui/field-input";
import { otpSchema } from "../lib/validation";
export default function Otp() {
  const [notice, setNotice] = useState(false);
  const form = useForm({ defaultValues: { otp: "" }, onSubmit: async () => setNotice(true) });
  return (
    <>
      <div className="mb-6 grid size-14 place-items-center rounded-2xl bg-violet-100 text-violet-700">
        <ShieldCheck className="size-7" />
      </div>
      <p className="eyebrow mb-4">ONE-TIME PASSWORD</p>
      <h1 className="subtitle mb-3">Verify your identity</h1>
      <p className="mb-8 text-sm leading-6 text-slate-500">Enter a 6-digit verification code. OTP delivery and verification require a real backend.</p>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void form.handleSubmit();
        }}
        className="space-y-5"
      >
        <form.Field
          name="otp"
          validators={{
            onBlur: ({ value }) => {
              const result = otpSchema.shape.otp.safeParse(value);
              return result.success ? undefined : result.error.issues[0]?.message;
            },
          }}
          children={(f) => <FieldInput name={f.name} label="Verification code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" maxLength={6} placeholder="000000" className="text-center text-xl font-bold tracking-[.5em]" value={f.state.value} onChange={(e) => f.handleChange(e.target.value.replace(/\D/g, "").slice(0, 6))} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />}
        />
        <Button type="submit" className="w-full">
          Verify code
        </Button>
      </form>
      {notice ? (
        <p role="status" className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          Demo only. No OTP has been sent or verified.
        </p>
      ) : null}
      <p className="mt-7 text-center text-sm text-slate-500">
        <Link to="/login" className="font-bold text-violet-700">
          Back to login
        </Link>
      </p>
    </>
  );
}
