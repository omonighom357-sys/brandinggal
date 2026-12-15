import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ImagePlus,
  Mail,
  MessageCircle,
  Trash2,
} from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brandConfig';
import { SERVICES_LIST, type ServiceCategoryName } from '../data/catalog';

interface QuotationSectionProps {
  preselectedCategory: ServiceCategoryName;
  preselectedReference?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  category: ServiceCategoryName;
  quantity: string;
  specifications: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  quantity?: string;
  description?: string;
  artwork?: string;
}

interface ArtworkFile {
  name: string;
  sizeLabel: string;
  previewUrl: string;
}

const STEPS = [
  { id: 1, num: '01', label: 'Category & Quantity' },
  { id: 2, num: '02', label: 'Specs & Artwork' },
  { id: 3, num: '03', label: 'Contact Details' },
] as const;

export const QuotationSection: React.FC<QuotationSectionProps> = ({
  preselectedCategory,
  preselectedReference,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    category: preselectedCategory,
    quantity: '',
    specifications: preselectedReference || '',
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [artwork, setArtwork] = useState<ArtworkFile | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      category: preselectedCategory,
      specifications: preselectedReference
        ? preselectedReference
        : prev.specifications,
    }));
    setSubmittedQuote(null);
    setStep(1);
  }, [preselectedCategory, preselectedReference]);

  useEffect(() => {
    return () => {
      if (artwork?.previewUrl) {
        URL.revokeObjectURL(artwork.previewUrl);
      }
    };
  }, [artwork]);

  const validateStep1 = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const qtyNum = Number(form.quantity);
    if (!form.quantity.trim() || !Number.isFinite(qtyNum) || qtyNum < 1) {
      nextErrors.quantity = 'Please enter an estimated quantity (at least 1).';
    }
    return nextErrors;
  };

  const validateStep2 = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description =
        'Please briefly describe your branding project (at least 10 characters).';
    }
    return nextErrors;
  };

  const validateStep3 = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    return nextErrors;
  };

  const handleNextStep = () => {
    if (step === 1) {
      const e1 = validateStep1();
      setErrors(e1);
      if (Object.keys(e1).length === 0) setStep(2);
    } else if (step === 2) {
      const e2 = validateStep2();
      setErrors(e2);
      if (Object.keys(e2).length === 0) setStep(3);
    }
  };

  const handleJumpToStep = (targetStep: 1 | 2 | 3) => {
    if (targetStep <= step) {
      setErrors({});
      setStep(targetStep);
      return;
    }
    if (step === 1) {
      const e1 = validateStep1();
      setErrors(e1);
      if (Object.keys(e1).length > 0) return;
      if (targetStep === 2) {
        setStep(2);
        return;
      }
    }
    const e2 = validateStep2();
    setErrors(e2);
    if (Object.keys(e2).length === 0) {
      setStep(targetStep);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        artwork: 'Please upload an image file (PNG, JPG, WebP, or SVG).',
      }));
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        artwork: 'Please keep reference artwork files under 10 MB.',
      }));
      return;
    }

    if (artwork?.previewUrl) {
      URL.revokeObjectURL(artwork.previewUrl);
    }

    const previewUrl = URL.createObjectURL(file);
    const sizeKb = Math.round(file.size / 1024);
    const sizeLabel = sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;

    setArtwork({
      name: file.name,
      sizeLabel,
      previewUrl,
    });
    setErrors((prev) => ({ ...prev, artwork: undefined }));
  };

  const removeArtwork = () => {
    if (artwork?.previewUrl) {
      URL.revokeObjectURL(artwork.previewUrl);
    }
    setArtwork(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allErrors = {
      ...validateStep1(),
      ...validateStep2(),
      ...validateStep3(),
    };
    setErrors(allErrors);
    if (Object.keys(allErrors).length > 0) {
      if (allErrors.quantity) setStep(1);
      else if (allErrors.description) setStep(2);
      else setStep(3);
      return;
    }
    setSubmittedQuote({ ...form });
    setWhatsappNotice(false);
  };

  const buildSummaryText = (quote: FormState) => {
    const lines = [
      `CUSTOM QUOTATION ENQUIRY — ${BRAND_CONFIG.brandName.toUpperCase()}`,
      `Name: ${quote.fullName}`,
      `Email: ${quote.email}`,
      `Phone: ${quote.phone}`,
      `Category: ${quote.category}`,
      `Quantity Required: ${quote.quantity}`,
      quote.specifications ? `Preferred Specifications: ${quote.specifications}` : null,
      `Project Description: ${quote.description}`,
      artwork
        ? `Artwork / Reference Attached: ${artwork.name} (attach file when sending)`
        : 'Artwork / Reference: None attached yet',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!submittedQuote) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submittedQuote));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleWhatsAppDispatch = () => {
    if (!submittedQuote) return;
    const url = buildWhatsAppUrl(buildSummaryText(submittedQuote));
    if (url) {
      window.location.href = url;
    } else {
      setWhatsappNotice(true);
    }
  };

  return (
    <section
      id="quote"
      className="py-20 sm:py-24 lg:py-28 bg-[#EFEAE0] border-b border-[#DED7CA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Context & Progress Rail */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#E04D1C]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#C84014]">
                Custom Quotation
              </span>
            </div>

            <h2
              className="font-display font-bold tracking-tight text-[#141413] leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)', textWrap: 'balance' }}
            >
              Request Your{' '}
              <span className="font-editorial italic font-semibold text-[#E04D1C]">
                Bespoke
              </span>{' '}
              Quote
            </h2>

            <p className="text-sm sm:text-base text-[#5C5A55] mt-4 leading-relaxed max-w-md">
              Complete three quick steps to prepare a structured quotation brief ready for
              WhatsApp or email dispatch.
            </p>

            {/* Interactive Vertical Step Indicator */}
            {!submittedQuote && (
              <div className="mt-8 pt-6 border-t border-[#DED7CA] space-y-3">
                {STEPS.map((s) => {
                  const isCurrent = step === s.id;
                  const isComplete = step > s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleJumpToStep(s.id)}
                      className={`w-full text-left flex items-center gap-4 px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-white border-[#141413] text-[#141413]'
                          : isComplete
                          ? 'bg-[#FAF8F4] border-[#DED7CA] text-[#141413] hover:border-[#141413]'
                          : 'bg-transparent border-transparent text-[#5C5A55] hover:bg-[#FAF8F4]/60'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs w-7 h-7 rounded-md flex items-center justify-center shrink-0 tabular-nums ${
                          isCurrent
                            ? 'bg-[#E04D1C] text-white'
                            : isComplete
                            ? 'bg-[#141413] text-white'
                            : 'bg-[#DFD8CA] text-[#5C5A55]'
                        }`}
                      >
                        {isComplete ? <Check className="w-3.5 h-3.5" /> : s.num}
                      </span>
                      <span className="text-sm font-semibold">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Guided Form or Confirmation Card */}
          <div className="lg:col-span-7">
            {!submittedQuote ? (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#DED7CA] rounded-2xl p-6 sm:p-8 shadow-xs"
              >
                {/* Progress Header */}
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#EFEAE0]">
                  <div>
                    <p className="font-mono text-xs text-[#E04D1C] tabular-nums">
                      Step 0{step} of 03
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#141413] mt-0.5">
                      {STEPS[step - 1].label}
                    </h3>
                  </div>
                  <div className="w-28 h-1.5 bg-[#EFEAE0] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#E04D1C] transition-all duration-300"
                      style={{ width: `${(step / 3) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Step 1: Category & Quantity */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="quote-category"
                        className="block text-xs font-semibold text-[#141413] mb-1.5"
                      >
                        Product or Service Category <span className="text-[#E04D1C]">*</span>
                      </label>
                      <select
                        id="quote-category"
                        value={form.category}
                        onChange={(e) =>
                          setForm({ ...form, category: e.target.value as ServiceCategoryName })
                        }
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F7F3EB] border border-[#D8D1C5] focus:border-[#141413] focus:bg-white rounded-lg outline-none transition-colors"
                      >
                        {SERVICES_LIST.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-quantity"
                        className="block text-xs font-semibold text-[#141413] mb-1.5"
                      >
                        Quantity Required <span className="text-[#E04D1C]">*</span>
                      </label>
                      <input
                        id="quote-quantity"
                        type="number"
                        min={1}
                        value={form.quantity}
                        onChange={(e) => {
                          setForm({ ...form, quantity: e.target.value });
                          if (errors.quantity) setErrors({ ...errors, quantity: undefined });
                        }}
                        placeholder="e.g. 50"
                        aria-invalid={Boolean(errors.quantity)}
                        aria-describedby={errors.quantity ? 'error-quantity' : undefined}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F7F3EB] border border-[#D8D1C5] focus:border-[#141413] focus:bg-white rounded-lg outline-none transition-colors tabular-nums"
                      />
                      {errors.quantity && (
                        <p id="error-quantity" className="text-xs text-[#C83510] mt-1.5 font-medium">
                          {errors.quantity}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#141413] hover:bg-[#E04D1C] rounded-lg transition-colors cursor-pointer"
                      >
                        Continue to Specs &amp; Artwork
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Specs, Description & Artwork Upload */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="quote-specs"
                        className="block text-xs font-semibold text-[#141413] mb-1.5"
                      >
                        Preferred Product Specifications
                      </label>
                      <input
                        id="quote-specs"
                        type="text"
                        value={form.specifications}
                        onChange={(e) => setForm({ ...form, specifications: e.target.value })}
                        placeholder="e.g. Black bag with gold trim, matte box, or unisex navy sizes"
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F7F3EB] border border-[#D8D1C5] focus:border-[#141413] focus:bg-white rounded-lg outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-description"
                        className="block text-xs font-semibold text-[#141413] mb-1.5"
                      >
                        Project Description <span className="text-[#E04D1C]">*</span>
                      </label>
                      <textarea
                        id="quote-description"
                        rows={4}
                        value={form.description}
                        onChange={(e) => {
                          setForm({ ...form, description: e.target.value });
                          if (errors.description)
                            setErrors({ ...errors, description: undefined });
                        }}
                        placeholder="Tell us about your brand, desired print placement, or event timeline..."
                        aria-invalid={Boolean(errors.description)}
                        aria-describedby={errors.description ? 'error-description' : undefined}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F3EB] border border-[#D8D1C5] focus:border-[#141413] focus:bg-white rounded-lg outline-none transition-colors resize-y"
                      />
                      {errors.description && (
                        <p
                          id="error-description"
                          className="text-xs text-[#C83510] mt-1.5 font-medium"
                        >
                          {errors.description}
                        </p>
                      )}
                    </div>

                    {/* Artwork Upload + Live Preview */}
                    <div>
                      <label className="block text-xs font-semibold text-[#141413] mb-1.5">
                        Upload Artwork, Logo or Reference Image
                      </label>

                      {!artwork ? (
                        <label
                          htmlFor="quote-artwork"
                          className="flex flex-col items-center justify-center border border-dashed border-[#C7BFB1] hover:border-[#E04D1C] bg-[#F7F3EB] rounded-xl p-5 text-center cursor-pointer transition-colors"
                        >
                          <ImagePlus className="w-6 h-6 text-[#E04D1C] mb-2" strokeWidth={1.75} />
                          <span className="text-sm font-medium text-[#141413]">
                            Click to attach logo or reference photo
                          </span>
                          <span className="text-xs text-[#5C5A55] mt-1">
                            PNG, JPG, WebP, or SVG up to 10 MB
                          </span>
                          <input
                            ref={fileInputRef}
                            id="quote-artwork"
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="sr-only"
                          />
                        </label>
                      ) : (
                        <div className="border border-[#DED7CA] bg-[#F7F3EB] rounded-xl p-4 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4 min-w-0">
                            <img
                              src={artwork.previewUrl}
                              alt="Uploaded artwork preview"
                              className="w-16 h-16 rounded-lg object-cover border border-[#DED7CA] bg-white shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#141413] truncate">
                                {artwork.name}
                              </p>
                              <p className="text-xs text-[#5C5A55] mt-0.5">
                                {artwork.sizeLabel} · Preview ready
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={removeArtwork}
                            aria-label="Remove uploaded artwork"
                            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DED7CA] bg-white text-[#5C5A55] hover:text-[#C83510] hover:border-[#C83510] transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {errors.artwork && (
                        <p className="text-xs text-[#C83510] mt-1.5 font-medium">
                          {errors.artwork}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setErrors({});
                          setStep(1);
                        }}
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#5C5A55] hover:text-[#141413] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#141413] hover:bg-[#E04D1C] rounded-lg transition-colors cursor-pointer"
                      >
                        Continue to Contact Details
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Contact Details & Prepare Quote */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="quote-fullname"
                        className="block text-xs font-semibold text-[#141413] mb-1.5"
                      >
                        Full Name <span className="text-[#E04D1C]">*</span>
                      </label>
                      <input
                        id="quote-fullname"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-fullname' : undefined}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F7F3EB] border border-[#D8D1C5] focus:border-[#141413] focus:bg-white rounded-lg outline-none transition-colors"
                      />
                      {errors.fullName && (
                        <p id="error-fullname" className="text-xs text-[#C83510] mt-1.5 font-medium">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="quote-email"
                          className="block text-xs font-semibold text-[#141413] mb-1.5"
                        >
                          Email Address <span className="text-[#E04D1C]">*</span>
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="name@company.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F7F3EB] border border-[#D8D1C5] focus:border-[#141413] focus:bg-white rounded-lg outline-none transition-colors"
                        />
                        {errors.email && (
                          <p id="error-email" className="text-xs text-[#C83510] mt-1.5 font-medium">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-xs font-semibold text-[#141413] mb-1.5"
                        >
                          Phone / WhatsApp Number <span className="text-[#E04D1C]">*</span>
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="+234 800 000 0000"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'error-phone' : undefined}
                          className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#F7F3EB] border border-[#D8D1C5] focus:border-[#141413] focus:bg-white rounded-lg outline-none transition-colors"
                        />
                        {errors.phone && (
                          <p id="error-phone" className="text-xs text-[#C83510] mt-1.5 font-medium">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#F7F3EB] border border-[#DED7CA] text-xs text-[#5C5A55] space-y-1">
                      <p className="font-semibold text-[#141413]">Brief Summary</p>
                      <p>
                        {form.category} · Quantity: <span className="tabular-nums">{form.quantity}</span>
                        {artwork ? ` · Artwork: ${artwork.name}` : ''}
                      </p>
                    </div>

                    <div className="pt-3 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setErrors({});
                          setStep(2);
                        }}
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#5C5A55] hover:text-[#141413] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>
                      <button
                        type="submit"
                        className="min-h-[48px] px-7 py-3 text-sm font-semibold text-white bg-[#E04D1C] hover:bg-[#C84014] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Prepare Custom Quote
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
            ) : (
              /* Confirmation & Dispatch Card */
              <div className="bg-white border border-[#DED7CA] rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-3 pb-5 border-b border-[#EFEAE0]">
                  <CheckCircle2 className="w-6 h-6 text-[#E04D1C] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#141413]">
                      Quotation Brief Ready
                    </h3>
                    <p className="text-sm text-[#5C5A55] mt-1 leading-relaxed">
                      Your project brief is formatted below. Choose WhatsApp, Email, or Copy to
                      send it directly to Branding Gal.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#F7F3EB] border border-[#DED7CA] rounded-xl p-5">
                  <div>
                    <dt className="text-xs text-[#5C5A55]">Full Name</dt>
                    <dd className="font-semibold text-[#141413] mt-0.5">
                      {submittedQuote.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5A55]">Email Address</dt>
                    <dd className="font-semibold text-[#141413] mt-0.5">
                      {submittedQuote.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5A55]">Phone / WhatsApp</dt>
                    <dd className="font-semibold text-[#141413] mt-0.5">
                      {submittedQuote.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C5A55]">Quantity Required</dt>
                    <dd className="font-semibold text-[#141413] mt-0.5 tabular-nums">
                      {submittedQuote.quantity}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#5C5A55]">Category</dt>
                    <dd className="font-semibold text-[#141413] mt-0.5">
                      {submittedQuote.category}
                    </dd>
                  </div>
                  {submittedQuote.specifications && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#5C5A55]">Preferred Specifications</dt>
                      <dd className="text-[#141413] mt-0.5">{submittedQuote.specifications}</dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#5C5A55]">Project Description</dt>
                    <dd className="text-[#141413] mt-0.5 whitespace-pre-line">
                      {submittedQuote.description}
                    </dd>
                  </div>
                  {artwork && (
                    <div className="sm:col-span-2 pt-3 border-t border-[#DED7CA] flex items-center gap-3">
                      <img
                        src={artwork.previewUrl}
                        alt="Attached reference preview"
                        className="w-12 h-12 rounded-md object-cover border border-[#DED7CA] bg-white"
                      />
                      <div>
                        <p className="text-xs text-[#5C5A55]">Reference Artwork</p>
                        <p className="text-xs font-semibold text-[#141413]">{artwork.name}</p>
                      </div>
                    </div>
                  )}
                </dl>

                {whatsappNotice && (
                  <div className="p-4 rounded-xl bg-[#F7F3EB] border border-[#E04D1C]/40 text-xs sm:text-sm text-[#141413]">
                    <strong>WhatsApp dispatch ready:</strong> Set{' '}
                    <code className="font-mono text-xs">whatsappNumber</code> in{' '}
                    <code className="font-mono text-xs">src/config/brandConfig.ts</code> to open
                    WhatsApp directly with this formatted brief.
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleWhatsAppDispatch}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#141413] hover:bg-[#262523] rounded-lg transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send via WhatsApp
                  </button>

                  <a
                    href={`mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
                      `Quote Request: ${submittedQuote.category}`
                    )}&body=${encodeURIComponent(buildSummaryText(submittedQuote))}`}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#141413] bg-[#F7F3EB] border border-[#D8D1C5] hover:border-[#141413] rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Open in Email
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#141413] bg-white border border-[#DED7CA] hover:border-[#141413] rounded-lg transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#E04D1C]" />
                        Copied Brief
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Summary
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-4 border-t border-[#EFEAE0] flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedQuote(null);
                      setStep(1);
                    }}
                    className="text-xs font-semibold text-[#E04D1C] hover:underline cursor-pointer"
                  >
                    Edit Enquiry Details
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedQuote(null);
                      setStep(1);
                      setForm({
                        fullName: '',
                        email: '',
                        phone: '',
                        category: preselectedCategory,
                        quantity: '',
                        specifications: '',
                        description: '',
                      });
                      removeArtwork();
                    }}
                    className="text-xs font-medium text-[#5C5A55] hover:text-[#141413] cursor-pointer"
                  >
                    Start a New Quote
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
