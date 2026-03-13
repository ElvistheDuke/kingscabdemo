'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuth } from '@/lib/auth-context';
import type { AuthModalStep } from '@/lib/types';

interface RegistrationGateProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface RegistrationFormData {
  fullName: string;
  phoneDigits: string;
  email: string;
}

interface RegistrationFormErrors {
  fullName?: string;
  phoneDigits?: string;
  email?: string;
}

export default function RegistrationGate({ isOpen, onClose, onSuccess }: RegistrationGateProps) {
  const { login } = useAuth();
  const [step, setStep] = useState<AuthModalStep>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    phoneDigits: '',
    email: '',
  });
  const [errors, setErrors] = useState<RegistrationFormErrors>({});

  function handleChange(field: keyof RegistrationFormData) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  function validate(): boolean {
    const newErrors: RegistrationFormErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phoneDigits.trim() || formData.phoneDigits.length < 10)
      newErrors.phoneDigits = 'Enter a valid 10-digit phone number';
    if (!formData.email.trim() || !formData.email.includes('@'))
      newErrors.email = 'Enter a valid email address';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    login({
      fullName: formData.fullName,
      phoneNumber: `+234${formData.phoneDigits}`,
      email: formData.email,
    });
    setIsLoading(false);
    setStep('success');
  }

  function handleContinue() {
    onClose();
    onSuccess();
    setStep('form');
    setFormData({ fullName: '', phoneDigits: '', email: '' });
  }

  function handleClose() {
    onClose();
    setStep('form');
    setFormData({ fullName: '', phoneDigits: '', email: '' });
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create Your Profile">
      <AnimatePresence mode="wait">
        {step === 'form' ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-sm text-slate-400 mb-6">
              A quick profile is required to confirm your booking and keep you updated.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                label="Full Name"
                placeholder="e.g. Adaeze Okoye"
                value={formData.fullName}
                onChange={handleChange('fullName')}
                error={errors.fullName}
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-300">Phone Number</label>
                <div className="flex">
                  <span className="flex items-center px-3 bg-[#0f172a] border border-r-0 border-[#334155] rounded-l-lg text-sm text-slate-400 whitespace-nowrap">
                    +234
                  </span>
                  <input
                    type="tel"
                    placeholder="0812 345 6789"
                    value={formData.phoneDigits}
                    onChange={handleChange('phoneDigits')}
                    maxLength={11}
                    className="flex-1 bg-[#1e293b] border border-[#334155] rounded-r-lg px-4 py-2.5 text-white placeholder:text-slate-500 text-sm outline-none focus:border-[#f59e0b] focus:ring-1 focus:ring-[#f59e0b] transition-colors"
                  />
                </div>
                {errors.phoneDigits && (
                  <p className="text-xs text-red-400">{errors.phoneDigits}</p>
                )}
              </div>
              <Input
                label="Email Address"
                type="email"
                placeholder="adaeze@example.com"
                value={formData.email}
                onChange={handleChange('email')}
                error={errors.email}
              />
              <Button type="submit" variant="primary" size="lg" className="w-full mt-2" isLoading={isLoading}>
                Create Profile &amp; Continue
              </Button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center text-center gap-4 py-4"
          >
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-1">Profile Created Successfully</h3>
              <p className="text-sm text-slate-400">
                Welcome, <span className="text-[#f59e0b] font-medium">{formData.fullName}</span>. You may now
                proceed to select your preferred vehicle.
              </p>
            </div>
            <Button variant="primary" size="lg" className="w-full mt-2" onClick={handleContinue}>
              Continue to Pricing
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
}
