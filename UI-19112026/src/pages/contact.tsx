import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { ArrowUpRight, CircleCheck, Mail, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Reveal } from "../components/motion/reveal";
import { Button } from "../components/ui/button";
import { FieldInput } from "../components/ui/field-input";
import { FieldTextarea } from "../components/ui/field-textarea";
import { LoaderOverlay } from "../components/ui/loader-overlay";
import { contactSchema, emailSchema, messageSchema, mobileSchema, nameSchema, validateField } from "../lib/validation";
import { submitDemoContact } from "../services/contact";
export default function Contact() {
  const [success, setSuccess] = useState(false);
  const mutation = useMutation({ mutationFn: submitDemoContact });
  const form = useForm({
    defaultValues: { name: "", email: "", mobile: "", message: "" },
    onSubmit: async ({ value }) => {
      const parsed = contactSchema.safeParse(value);
      if (!parsed.success) return;
      await mutation.mutateAsync(parsed.data);
      setSuccess(true);
    },
  });
  return (
    <section className="section-space">
      <div className="container-site grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
        <Reveal className="space-y-7">
          <p className="eyebrow">GET IN TOUCH</p>
          <h1 className="headtitle">
            Let's make something <span className="text-violet-600">great.</span>
          </h1>
          <p className="desc max-w-md">Have an idea, a question, or just want to say hello? We'd love to hear from you.</p>
          <div className="space-y-4 pt-6">
            {[
              { icon: Mail, title: "Email us", value: "hello@example.com" },
              { icon: MapPin, title: "Our location", value: "Available worldwide" },
              { icon: MessageCircle, title: "Response", value: "This contact form uses a demo API" },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-violet-100 text-violet-700">
                  <item.icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08} className="surface-card p-7 sm:p-10">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="subtitle !text-2xl">Send a message</h2>
              <p className="mt-2 text-sm text-slate-500">We'll show a demo confirmation after submission.</p>
            </div>
            <ArrowUpRight className="size-6 text-violet-600" />
          </div>
          {success ? (
            <div role="status" className="rounded-2xl bg-emerald-50 p-6 text-emerald-800">
              <CircleCheck className="mb-3 size-8" />
              <h3 className="font-bold">Demo submission successful</h3>
              <p className="mt-2 text-sm">JSONPlaceholder returned a mock POST response. No real message was delivered.</p>
              <Button
                className="mt-5"
                variant="secondary"
                onClick={() => {
                  setSuccess(false);
                  mutation.reset();
                  form.reset();
                }}
              >
                Send another
              </Button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                void form.handleSubmit();
              }}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <form.Field name="name" validators={{ onBlur: ({ value }) => validateField(nameSchema, value), onChange: ({ value }) => validateField(nameSchema, value) }} children={(f) => <FieldInput name={f.name} label="Full name" placeholder="Alex Morgan" maxLength={60} value={f.state.value} onChange={(e) => f.handleChange(e.target.value)} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />} />
                <form.Field name="email" validators={{ onBlur: ({ value }) => validateField(emailSchema, value), onChange: ({ value }) => validateField(emailSchema, value) }} children={(f) => <FieldInput name={f.name} label="Email address" type="email" placeholder="alex@example.com" maxLength={120} value={f.state.value} onChange={(e) => f.handleChange(e.target.value)} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />} />
              </div>
              <form.Field name="mobile" validators={{ onBlur: ({ value }) => validateField(mobileSchema, value), onChange: ({ value }) => validateField(mobileSchema, value) }} children={(f) => <FieldInput name={f.name} label="Mobile number" type="tel" placeholder="9876543210" maxLength={14} inputMode="tel" value={f.state.value} onChange={(e) => f.handleChange(e.target.value)} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />} />
              <form.Field name="message" validators={{ onBlur: ({ value }) => validateField(messageSchema, value), onChange: ({ value }) => validateField(messageSchema, value) }} children={(f) => <FieldTextarea name={f.name} label="Your message" placeholder="Tell us what you're working on..." maxLength={1000} rows={5} value={f.state.value} onChange={(e) => f.handleChange(e.target.value)} onBlur={f.handleBlur} error={f.state.meta.isTouched ? f.state.meta.errors.join(", ") : undefined} />} />
              {mutation.isError ? (
                <p role="alert" className="text-sm text-rose-600">
                  Could not submit. Please try again.
                </p>
              ) : null}
              <form.Subscribe
                selector={(s) => [s.canSubmit, s.isSubmitting]}
                children={([canSubmit, isSubmitting]) => (
                  <Button type="submit" arrow className="w-full" disabled={!canSubmit} loading={isSubmitting || mutation.isPending}>
                    Send message
                  </Button>
                )}
              />
              <p className="text-center text-xs leading-5 text-slate-400">Demo only: JSONPlaceholder simulates creating a post.</p>
            </form>
          )}
        </Reveal>
      </div>
      <LoaderOverlay open={mutation.isPending} label="Sending demo request..." />
    </section>
  );
}
