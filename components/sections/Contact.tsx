"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { GlowCard } from "@/components/ui/GlowCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { siteConfig } from "@/constants/data";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  ExternalLink,
  Link2,
  Code2,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    copyable: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
    copyable: false,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.location,
    href: undefined,
    copyable: false,
  },
];

const socialLinks = [
  {
    icon: Code2,
    label: "GitHub",
    href: siteConfig.social.github,
  },
  {
    icon: Link2,
    label: "LinkedIn",
    href: siteConfig.social.linkedin,
  },
  {
    icon: ExternalLink,
    label: "LeetCode",
    href: siteConfig.social.leetcode,
  },
];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleCopy = async () => {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Contact form — connect to your preferred service (Formspree, EmailJS, etc.)
    const mailtoLink = `mailto:${siteConfig.email}?subject=Portfolio Contact from ${formState.name}&body=${encodeURIComponent(formState.message)}`;
    window.open(mailtoLink);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <SectionHeading title="Get In Touch" subtitle="Contact" />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto items-stretch">
          {/* Contact Info */}
          <RevealOnScroll direction="left" delay={0.1} className="h-full">
            <div className="space-y-6 h-full flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-3">Let&apos;s work together</h3>
                  <p className="text-muted leading-relaxed">
                    I&apos;m always interested in hearing about new opportunities, collaborations,
                    and exciting projects. Feel free to reach out!
                  </p>
                </div>

                {/* Contact Cards */}
                <div className="space-y-3">
                  {contactInfo.map((info) => (
                    <div
                      key={info.label}
                      className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border-subtle hover:border-accent/20 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                        <info.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted uppercase tracking-wider">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-sm font-medium text-white hover:text-accent transition-colors truncate block"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-white truncate">
                            {info.value}
                          </p>
                        )}
                      </div>
                      {info.copyable && (
                        <button
                          onClick={handleCopy}
                          className="p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                          aria-label="Copy email"
                          id="copy-email-btn"
                        >
                          {copied ? (
                            <Check className="w-4 h-4 text-green-400" />
                          ) : (
                            <Copy className="w-4 h-4 text-muted" />
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div>
                <p className="text-xs text-muted uppercase tracking-widest mb-3">
                  Find me on
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-xl bg-card border border-border-subtle flex items-center justify-center text-muted hover:text-accent hover:border-accent/30 hover:-translate-y-1 transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Contact Form */}
          <RevealOnScroll direction="right" delay={0.2} className="h-full">
            <GlowCard className="h-full">
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border-subtle text-white placeholder-gray-600 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border-subtle text-white placeholder-gray-600 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border-subtle text-white placeholder-gray-600 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 transition-all resize-none"
                      placeholder="Tell me about your project or opportunity..."
                    />
                  </div>
                </div>

                <MagneticButton variant="primary" className="w-full justify-center mt-4">
                  <Send className="w-4 h-4" />
                  Send Message
                </MagneticButton>
              </form>
            </GlowCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
