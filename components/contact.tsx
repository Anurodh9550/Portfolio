"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { SectionHeading } from "./reveal";
import { Button } from "./ui/button";

type FormValues = {
  name: string;
  email: string;
  company: string;
  role: string;
  message: string;
};

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>();

  const onSubmit = (values: FormValues) => {
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company}\nRole: ${values.role}\n\n${values.message}`
    );
    const subject = encodeURIComponent(`Opportunity: ${values.role} at ${values.company}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
    reset();
  };

  const links = [
    { label: "Email", href: siteConfig.social.email, icon: Mail, value: siteConfig.email },
    { label: "Phone", href: `tel:+919135895389`, icon: MessageCircle, value: siteConfig.phone },
    { label: "LinkedIn", href: siteConfig.social.linkedin, icon: Linkedin, value: "anurodh-kumar" },
    { label: "GitHub", href: siteConfig.social.github, icon: Github, value: "Anurodh9550" },
  ];

  return (
    <section id="contact" className="border-t border-[var(--line)] px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Hiring for a Python or full stack role?"
            subtitle="Email is the fastest path. The form opens your mail app with the role and company filled in."
          />
          <div className="space-y-3">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-3 border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] transition hover:border-[var(--mark)]"
                >
                  <Icon className="h-4 w-4 text-[var(--mark)]" />
                  <span>
                    <span className="block text-xs text-[var(--faint)]">{link.label}</span>
                    {link.value}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="panel p-6" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-[var(--quiet)]">
              Name
              <input className="field mt-1" {...register("name", { required: "Name is required" })} />
              {errors.name && <span className="text-xs text-red-400">{errors.name.message}</span>}
            </label>
            <label className="text-sm text-[var(--quiet)]">
              Email
              <input type="email" className="field mt-1" {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" } })} />
              {errors.email && <span className="text-xs text-red-400">{errors.email.message}</span>}
            </label>
            <label className="text-sm text-[var(--quiet)]">
              Company
              <input className="field mt-1" {...register("company", { required: "Company is required" })} />
              {errors.company && <span className="text-xs text-red-400">{errors.company.message}</span>}
            </label>
            <label className="text-sm text-[var(--quiet)]">
              Role
              <input className="field mt-1" placeholder="Python Developer" {...register("role", { required: "Role is required" })} />
              {errors.role && <span className="text-xs text-red-400">{errors.role.message}</span>}
            </label>
          </div>
          <label className="mt-4 block text-sm text-[var(--quiet)]">
            Message
            <textarea rows={5} className="field mt-1 resize-none" {...register("message", { required: "Message is required", minLength: { value: 12, message: "Add a little more detail" } })} />
            {errors.message && <span className="text-xs text-red-400">{errors.message.message}</span>}
          </label>
          <Button type="submit" className="mt-5 w-full">Open email</Button>
          {sent && <p className="mt-3 text-sm text-emerald-400">Your email app should open with this note.</p>}
        </form>
      </div>
    </section>
  );
}
