'use client';

import React, { useState } from 'react';
import { AxiosError } from 'axios';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import api from '@/services/api';

interface PropertyEnquiryFormProps {
  propertyTitle: string;
  propertyLocation: string;
}

const CONTACT_PHONE_DISPLAY = '+91 94999 33461';
const CONTACT_PHONE_HREF = 'tel:+919499933461';
const WHATSAPP_NUMBER = '919499933461';

export default function PropertyEnquiryForm({
  propertyTitle,
  propertyLocation,
}: PropertyEnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(
    `I am interested in ${propertyTitle} (${propertyLocation}). Please share pricing, availability, and site visit details.`
  );
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Prajha Group, I am interested in ${propertyTitle} (${propertyLocation}). Please share more details.`
  )}`;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/add/contact', {
        name: name.trim(),
        email: email.trim(),
        phNo: phone ? Number(phone) : undefined,
        propertyLocation: `${propertyTitle} — ${propertyLocation}`,
        message: message.trim(),
      });

      if (response.data?.success === false) {
        setError(
          response.data?.message ||
            'Unable to submit your enquiry right now. Please try again.'
        );
      } else {
        setSubmitted(true);
      }
    } catch (submitError) {
      const axiosError = submitError as AxiosError<{ message?: string }>;
      setError(
        axiosError.response?.data?.message ||
          'Unable to submit your enquiry right now. Please call or WhatsApp us directly.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setPhone('');
    setEmail('');
    setMessage(
      `I am interested in ${propertyTitle} (${propertyLocation}). Please share pricing, availability, and site visit details.`
    );
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F7] border border-stone-300 text-sm text-slate-900 placeholder:text-stone-400 focus:bg-white focus:border-[#166534] focus:outline-none focus:ring-2 focus:ring-[#166534]/15 transition-colors';

  return (
    <div
      id="property-enquiry"
      className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm scroll-mt-32"
    >
      {/* Architectural Forest-Green Header */}
      <div className="bg-[#0B2217] text-white p-6 space-y-4">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-300">
            Prajha Group Sales Desk
          </p>
          <h2 className="text-xl font-bold font-playfair text-white leading-snug">
            Request Pricing &amp; Site Visit
          </h2>
        </div>

        {/* Direct Call & WhatsApp Actions */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={CONTACT_PHONE_HREF}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#F37924] hover:bg-[#e06816] text-white text-xs font-semibold transition-colors"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>Call Now</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0 text-emerald-300" />
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="flex items-center justify-between text-xs text-white/80 pt-1 border-t border-white/15">
          <a
            href={CONTACT_PHONE_HREF}
            className="font-bold text-white hover:text-amber-300 transition-colors"
          >
            {CONTACT_PHONE_DISPLAY}
          </a>
          <span className="inline-flex items-center gap-1 text-[11px] text-white/70">
            <Clock className="w-3 h-3" /> 10 AM – 6 PM
          </span>
        </div>
      </div>

      {/* Form Body */}
      <div className="p-6">
        {submitted ? (
          <div
            role="status"
            className="rounded-lg bg-[#F3F8F5] border border-[#166534]/20 p-5 text-center space-y-3"
          >
            <CheckCircle2 className="w-9 h-9 text-[#166534] mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 font-playfair">
              Enquiry Submitted
            </h3>
            <p className="text-xs text-stone-700 leading-relaxed">
              Thank you for enquiring about <strong>{propertyTitle}</strong>.
              Our advisor will get back to you shortly.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#166534] hover:bg-[#0F2D24] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Send Another Enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="enquiry-property"
                className="block text-xs font-semibold text-stone-700 mb-1"
              >
                Property
              </label>
              <input
                id="enquiry-property"
                name="property"
                type="text"
                readOnly
                value={propertyTitle}
                className="w-full px-3.5 py-2.5 rounded-lg bg-stone-100 border border-stone-200 text-sm font-semibold text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-name"
                className="block text-xs font-semibold text-stone-700 mb-1"
              >
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-phone"
                className="block text-xs font-semibold text-stone-700 mb-1"
              >
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(event) =>
                  setPhone(event.target.value.replace(/\D/g, ''))
                }
                placeholder="10-digit mobile number"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-email"
                className="block text-xs font-semibold text-stone-700 mb-1"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-xs font-semibold text-stone-700 mb-1"
              >
                Message <span className="text-red-600">*</span>
              </label>
              <textarea
                id="enquiry-message"
                name="message"
                rows={3}
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className={`${inputClass} resize-none`}
              />
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-5 rounded-lg bg-[#166534] hover:bg-[#0F2D24] disabled:opacity-70 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Enquiry</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
