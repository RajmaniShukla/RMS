"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { personalInfo } from "@/app/data";
import { SectionWrapper, Button } from "@/app/components/ui";

interface ContactFormData { name: string; email: string; subject: string; message: string; }

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setStatus("idle");
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        { from_name: data.name, from_email: data.email, subject: data.subject, message: data.message },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      reset();
      setStatus("success");
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full px-4 py-3 bg-[var(--surface)] border border-[var(--border)] rounded-xl text-[var(--text-primary)] text-base placeholder-[var(--text-muted)] focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 hover:border-gray-400 dark:hover:border-gray-600 transition-all duration-200";

  return (
    <SectionWrapper id="contact" title="Get in Touch" subtitle="Have a project or opportunity? Let's talk.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
        <div>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg mb-8 leading-relaxed">
            I&apos;m currently open to Senior/Lead engineering roles, consulting engagements, and interesting AI/infrastructure projects.
            Fill out the form or reach out directly — I reply within 24 hours.
          </p>

          <div className="space-y-4">
            <a href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-4 p-4 card-base glow-card group">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 text-xl">📧</div>
              <div>
                <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-0.5">Email</p>
                <p className="text-sm font-medium text-[var(--text-primary)] break-all">{personalInfo.email}</p>
              </div>
            </a>

            <a href={personalInfo.socialLinks.find(l => l.name === "LinkedIn")?.url || "#"} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 card-base glow-card group">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 text-xl">💼</div>
              <div>
                <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-0.5">LinkedIn</p>
                <p className="text-sm font-medium text-[var(--text-primary)]">Connect with me</p>
              </div>
            </a>
          </div>
        </div>

        <div className="card-base p-5 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Name</label>
                <input {...register("name", { required: "Required" })} placeholder="Your name" className={inputClass} />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Email</label>
                <input {...register("email", { required: "Required", pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email" } })} type="email" placeholder="your@email.com" className={inputClass} />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Subject</label>
              <input {...register("subject", { required: "Required" })} placeholder="What's this about?" className={inputClass} />
              {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Message</label>
              <textarea {...register("message", { required: "Required", minLength: { value: 10, message: "Too short" } })} placeholder="Tell me about your project or opportunity..." rows={5} className={`${inputClass} resize-none`} />
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
            </div>

            <Button type="submit" disabled={isSubmitting} variant="accent" size="lg" className="w-full justify-center">
              {isSubmitting ? (
                <><svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg> Sending...</>
              ) : <><span>✉️</span> Send Message</>}
            </Button>

            {status === "success" && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-sm flex items-center gap-2">
                <span>✅</span> Sent! I&apos;ll get back to you within 24 hours.
              </div>
            )}
            {status === "error" && (
              <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm flex items-center gap-2">
                <span>❌</span> Failed to send. Please email me directly.
              </div>
            )}
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
