'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  MapPin, 
  Copy, 
  Check, 
  Send,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import { SiWhatsapp, SiGithub, SiLinkedin, SiX, SiFacebook } from 'react-icons/si';
import { personalInfo, socialLinks as portfolioSocialLinks } from '@/data/portfolio';
import emailjs from '@emailjs/browser';
import SuccessModal from './SuccessModal';

export default function DedicatedContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleChange = (e) => {
    if (errorMsg) setErrorMsg('');
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_y380e22';
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_v84k5o8';
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'Nq88uR-T2g2H3sH2L';

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject || 'Portfolio Inquiry',
          message: formData.message,
          to_name: 'Tafsir Chowdhury',
        },
        publicKey
      );

      setIsSuccessModalOpen(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Email send failed:', error);
      setErrorMsg('Failed to send message. Please reach out directly via email or WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactChannels = [
    {
      title: 'Email Address',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      accent: 'text-[#0F766E] dark:text-[#2DD4BF]',
      iconBoxBg: 'bg-[#0F766E]/10 dark:bg-[#14B8A6]/15 border-[#0F766E]/25 dark:border-[#2DD4BF]/30',
      hoverBorder: 'hover:border-[#0F766E]/40 dark:hover:border-[#2DD4BF]/40',
      actionText: 'Compose Email',
      onCopy: handleCopyEmail,
      isCopied: copiedEmail,
    },
    {
      title: 'WhatsApp & Direct Call',
      value: personalInfo.phone,
      href: 'https://wa.me/8801633996633',
      icon: SiWhatsapp,
      accent: 'text-[#25D366]',
      iconBoxBg: 'bg-[#25D366]/10 dark:bg-[#25D366]/15 border-[#25D366]/25 dark:border-[#25D366]/30',
      hoverBorder: 'hover:border-[#25D366]/40',
      actionText: 'Open Chat',
      onCopy: handleCopyPhone,
      isCopied: copiedPhone,
    },
    {
      title: 'Location & Timezone',
      value: `${personalInfo.location} (GMT+6)`,
      subtitle: 'Available worldwide for remote work & consulting',
      icon: MapPin,
      accent: 'text-[#C8563D] dark:text-[#F59E0B]',
      iconBoxBg: 'bg-[#E06D53]/10 dark:bg-[#F59E0B]/15 border-[#E06D53]/25 dark:border-[#F59E0B]/30',
      hoverBorder: 'hover:border-[#E06D53]/40 dark:hover:border-[#F59E0B]/40',
    },
  ];

  const socialStyleMap = {
    github: {
      icon: SiGithub,
      color: 'text-[#181717] dark:text-white',
      iconBoxBg: 'bg-black/5 dark:bg-white/10 border-black/10 dark:border-white/15',
      hoverBorder: 'hover:border-black/30 dark:hover:border-white/30',
      textHover: 'group-hover:text-black dark:group-hover:text-white',
    },
    linkedin: {
      icon: SiLinkedin,
      color: 'text-[#0A66C2]',
      iconBoxBg: 'bg-[#0A66C2]/10 dark:bg-[#0A66C2]/15 border-[#0A66C2]/25 dark:border-[#0A66C2]/30',
      hoverBorder: 'hover:border-[#0A66C2]/45',
      textHover: 'group-hover:text-[#0A66C2]',
    },
    x: {
      icon: SiX,
      color: 'text-black dark:text-white',
      iconBoxBg: 'bg-black/5 dark:bg-white/10 border-black/10 dark:border-white/15',
      hoverBorder: 'hover:border-black/30 dark:hover:border-white/30',
      textHover: 'group-hover:text-black dark:group-hover:text-white',
    },
    facebook: {
      icon: SiFacebook,
      color: 'text-[#1877F2]',
      iconBoxBg: 'bg-[#1877F2]/10 dark:bg-[#1877F2]/15 border-[#1877F2]/25 dark:border-[#1877F2]/30',
      hoverBorder: 'hover:border-[#1877F2]/45',
      textHover: 'group-hover:text-[#1877F2]',
    },
  };

  const socialLinks = portfolioSocialLinks.map((social) => {
    const style = socialStyleMap[social.id] || socialStyleMap.github;
    return {
      ...social,
      icon: style.icon,
      iconColor: style.color,
      iconBoxBg: style.iconBoxBg,
      hoverBorder: style.hoverBorder,
      textHover: style.textHover,
    };
  });

  return (
    <div className="space-y-12">
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />

      {/* Primary Direct Channels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {contactChannels.map((channel, idx) => {
          const Icon = channel.icon;
          return (
            <motion.div
              key={channel.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className={`group p-5 rounded-2xl bg-[#F1EFEA]/80 dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 flex flex-col justify-between gap-4 transition-colors ${channel.hoverBorder}`}
            >
              <div className="space-y-2.5">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5 ${channel.iconBoxBg}`}>
                  <Icon className={`w-5 h-5 ${channel.accent}`} aria-hidden="true" />
                </div>
                <h2 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#6E7482] dark:text-[#7C8393]">
                  {channel.title}
                </h2>
                <p className="text-sm font-bold text-[#181A20] dark:text-[#F3F4F6] break-all">
                  {channel.value}
                </p>
                {channel.subtitle && (
                  <p className="text-xs text-[#5A606E] dark:text-[#A1A8B5] leading-relaxed">
                    {channel.subtitle}
                  </p>
                )}
              </div>

              {channel.href && (
                <div className="flex items-center gap-2 pt-3 border-t border-[rgba(24,26,32,0.07)] dark:border-white/10">
                  <a
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-[#181A20] dark:text-[#F3F4F6] hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
                  >
                    <span>{channel.actionText}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={channel.onCopy}
                    className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] rounded-lg text-[#5A606E] dark:text-[#A1A8B5] hover:text-[#181A20] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#0F1117] transition-colors ml-auto cursor-pointer"
                    aria-label={channel.isCopied ? `${channel.title} copied` : `Copy ${channel.title}`}
                  >
                    {channel.isCopied ? (
                      <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Social Profiles Grid */}
      <section className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#6E7482] dark:text-[#7C8393]">
          Professional Networks &amp; Socials
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-3 sm:p-4 rounded-xl bg-[#F1EFEA]/80 dark:bg-[#171A23] border border-[rgba(24,26,32,0.08)] dark:border-white/10 transition-colors flex items-center gap-2.5 sm:gap-3 cursor-pointer ${social.hoverBorder}`}
              >
                <div className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5 shrink-0 ${social.iconBoxBg} ${social.iconColor}`}>
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className={`block text-xs font-bold text-[#181A20] dark:text-[#F3F4F6] truncate transition-colors ${social.textHover}`}>
                    {social.name}
                  </span>
                  <span className="block text-[11px] text-[#5A606E] dark:text-[#A1A8B5] truncate">
                    {social.handle}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Direct Interactive Message Form */}
      <section className="space-y-4 pt-8 border-t border-[rgba(24,26,32,0.08)] dark:border-white/10">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#181A20] dark:text-[#F3F4F6]">
            Send a Direct Message
          </h2>
          <p className="text-sm text-[#5A606E] dark:text-[#A1A8B5]">
            Fill in your details below and your inquiry goes straight to my inbox.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="name" className="block text-xs font-semibold text-[#181A20] dark:text-[#F3F4F6]">
                Your Name *
              </label>
              <input
                id="name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Tafsir Chowdhury"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[rgba(24,26,32,0.12)] dark:border-white/15 bg-[#FAF9F6] dark:bg-[#0F1117] text-sm text-[#181A20] dark:text-[#F3F4F6] placeholder:text-[#6E7482] dark:placeholder:text-[#7C8393] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] focus-visible:border-transparent transition-shadow"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-semibold text-[#181A20] dark:text-[#F3F4F6]">
                Your Email *
              </label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[rgba(24,26,32,0.12)] dark:border-white/15 bg-[#FAF9F6] dark:bg-[#0F1117] text-sm text-[#181A20] dark:text-[#F3F4F6] placeholder:text-[#6E7482] dark:placeholder:text-[#7C8393] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] focus-visible:border-transparent transition-shadow"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="subject" className="block text-xs font-semibold text-[#181A20] dark:text-[#F3F4F6]">
              Subject <span className="font-normal text-[#6E7482] dark:text-[#7C8393]">(Optional)</span>
            </label>
            <input
              id="subject"
              type="text"
              name="subject"
              placeholder="Project Collaboration / Contract Inquiry"
              value={formData.subject}
              onChange={handleChange}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[rgba(24,26,32,0.12)] dark:border-white/15 bg-[#FAF9F6] dark:bg-[#0F1117] text-sm text-[#181A20] dark:text-[#F3F4F6] placeholder:text-[#6E7482] dark:placeholder:text-[#7C8393] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] focus-visible:border-transparent transition-shadow"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="message" className="block text-xs font-semibold text-[#181A20] dark:text-[#F3F4F6]">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell me about your project, timeline, or goals..."
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl border border-[rgba(24,26,32,0.12)] dark:border-white/15 bg-[#FAF9F6] dark:bg-[#0F1117] text-sm text-[#181A20] dark:text-[#F3F4F6] placeholder:text-[#6E7482] dark:placeholder:text-[#7C8393] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF] focus-visible:border-transparent transition-shadow resize-none"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-sm font-medium text-rose-600 dark:text-rose-400">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold shadow-sm shadow-[#0F766E]/20 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </section>
    </div>
  );
}
