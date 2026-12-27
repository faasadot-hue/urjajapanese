"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site-config";

const interestMessages: Record<string, string> = {
  "JLPT Coaching (N5–N1)":
    "I would like to enquire about your JLPT Coaching (N5–N1) program, including batch timings, duration, and enrollment details.",
  "Corporate Training":
    "I would like to enquire about Corporate Japanese Training for our organization, including customized modules and schedules.",
  "Institutional Partnerships":
    "I would like to enquire about Institutional Partnerships (student training, credit courses, JLPT courses, and club activities) for our institution.",
  "Hiring a Bilingual Professional":
    "I would like to enquire about hiring a bilingual Japanese professional through your recruitment services.",
  "Translation & Interpretation":
    "I would like to enquire about your Japanese Translation & Interpretation services.",
  "Business Japanese":
    "I would like to enquire about your Business Japanese course for working professionals.",
  "Train the Trainers":
    "I would like to enquire about your Train the Trainers program for Japanese language teachers.",
  "Business Culture":
    "I would like to enquire about your Japanese Business Culture training program.",
  "Conversation Japanese":
    "I would like to enquire about your Conversation Japanese course.",
  "Not sure yet":
    "I would like to know more about URJA's services and get guidance on choosing the right program.",
};

const interestOptions = Object.keys(interestMessages);

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [userType, setUserType] = useState("Student");
  const [interest, setInterest] = useState(interestOptions[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const phoneDigits = siteConfig.whatsappNumber.replace(/\D/g, "");
    const enquiryBody =
      interestMessages[interest] ??
      "I would like to request a call and learn more about URJA's services.";

    const lines = [
      "Hi URJA!",
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `I am a: ${userType}`,
      `Enquiry for: ${interest}`,
      "",
      enquiryBody,
    ];

    if (message.trim()) {
      lines.push("", `Additional details: ${message.trim()}`);
    }

    const whatsappHref = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    const opened = window.open(whatsappHref, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = whatsappHref;
    }
  };

  return (
    <div className="w-full lg:w-3/5 bg-card/90 backdrop-blur-sm border border-border/50 p-8 md:p-10 rounded-3xl shadow-lg">
      <h2 className="text-2xl font-bold mb-8">Request a Call Back</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Name <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-12 px-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="Your full name"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium">
              Mobile No. <span className="text-destructive">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-12 px-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="+91"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="type" className="text-sm font-medium">
              I am a
            </label>
            <select
              id="type"
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              className="w-full h-12 px-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none"
            >
              <option value="Student">Student</option>
              <option value="Professional">Professional</option>
              <option value="College">College</option>
              <option value="Company">Company</option>
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor="interest" className="text-sm font-medium">
              I am interested in
            </label>
            <select
              id="interest"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full h-12 px-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none"
            >
              {interestOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium">
            Message <span className="text-muted-foreground font-normal">(optional)</span>
          </label>
          <textarea
            id="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            placeholder="Any specific goals or questions?"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary text-primary-foreground h-14 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors"
        >
          Request a Call
        </button>
      </form>
    </div>
  );
}
