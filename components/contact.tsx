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
  projectType: string;
  budget: string;
  message: string;
};

const projectTypes = ["Web application", "Django API", "Next.js website", "AI solution", "Automation", "Other"];
const budgets = ["Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2,00,000", "₹2,00,000+", "Not sure yet"];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    defaultValues: { projectType: projectTypes[0], budget: budgets[4] },
  });

  const onSubmit = (values: FormValues) => {
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nProject: ${values.projectType}\nBudget: ${values.budget}\n\n${values.message}`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`${values.projectType} inquiry`)}&body=${body}`;
    setSent(true);
    reset();
  };

  const links = [
    { label: "LinkedIn", href: siteConfig.social.linkedin, icon: Linkedin, value: "Anurodh Kumar" },
    { label: "GitHub", href: siteConfig.social.github, icon: Github, value: "Anurodh9550" },
    { label: "Email", href: siteConfig.social.email, icon: Mail, value: siteConfig.email },
    { label: "WhatsApp", href: siteConfig.whatsapp, icon: MessageCircle, value: siteConfig.phone },
  ];

  return (
    <section id="contact" className="px-4 py-24 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading eyebrow="Contact" title="Tell me what you want to build." subtitle="Recruiters, founders and teams — send the brief and I’ll reply with a clear next step." />
          <div className="space-y-3">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0c1526] px-4 py-3 text-sm text-slate-200 shadow-[0_10px_24px_rgba(2,8,20,0.25)] transition duration-300 hover:border-[#3EC8FF]/50 hover:shadow-[0_18px_36px_rgba(2,8,20,0.5)]">
                  <Icon className="h-4 w-4 text-cyan-200" />
                  <span>
                    <span className="block text-xs text-slate-500">{link.label}</span>
                    {link.value}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="rounded-[1.75rem] border border-white/10 bg-[#0c1526] p-6 shadow-[0_16px_40px_rgba(2,8,20,0.35)] transition duration-300 hover:border-[#3EC8FF]/35 hover:shadow-[0_24px_50px_rgba(2,8,20,0.55)]" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-slate-300">
              Name
              <input className="field mt-1" {...register("name", { required: "Name is required" })} />
              {errors.name && <span className="text-xs text-red-400">{errors.name.message}</span>}
            </label>
            <label className="text-sm text-slate-300">
              Email
              <input type="email" className="field mt-1" {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" } })} />
              {errors.email && <span className="text-xs text-red-400">{errors.email.message}</span>}
            </label>
            <label className="text-sm text-slate-300">
              Project Type
              <select className="field mt-1" {...register("projectType", { required: true })}>
                {projectTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>
            <label className="text-sm text-slate-300">
              Budget
              <select className="field mt-1" {...register("budget", { required: true })}>
                {budgets.map((budget) => <option key={budget}>{budget}</option>)}
              </select>
            </label>
          </div>
          <label className="mt-4 block text-sm text-slate-300">
            Message
            <textarea rows={5} className="field mt-1 resize-none" {...register("message", { required: "Message is required", minLength: { value: 12, message: "Add a little more detail" } })} />
            {errors.message && <span className="text-xs text-red-400">{errors.message.message}</span>}
          </label>
          <Button type="submit" className="mt-5 w-full">Send inquiry</Button>
          {sent && <p className="mt-3 text-sm text-emerald-400">Your email app is opening with this brief.</p>}
        </form>
      </div>
    </section>
  );
}
