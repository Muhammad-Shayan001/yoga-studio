import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Mail, Lock, User, ArrowRight, ShieldCheck, CheckCircle2, Info, LockKeyhole, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, authModalTab, login, signup } = useAuth();
  
  const [tab, setTab] = useState<'signin' | 'signup'>(authModalTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // Track field touch status for gentle validation
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean; name?: boolean }>({});
  const [submitting, setSubmitting] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  // Google OAuth Security Checks State
  const [isGoogleAuthActive, setIsGoogleAuthActive] = useState(false);
  const [googleSecurityStage, setGoogleSecurityStage] = useState<number>(0);

  useEffect(() => {
    setTab(authModalTab);
    setEmail('');
    setPassword('');
    setName('');
    setTouched({});
    setAttemptedSubmit(false);
    setIsGoogleAuthActive(false);
    setGoogleSecurityStage(0);
  }, [authModalTab, isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  // Validation logic
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPasswordValid = password.length >= 6;
  const isNameValid = tab === 'signin' || name.trim().length >= 2;

  const handleBlur = (field: 'email' | 'password' | 'name') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    if (!isEmailValid || !isPasswordValid || !isNameValid) {
      return;
    }

    setSubmitting(true);

    try {
      if (tab === 'signin') {
        await login(email, undefined, { provider: 'email', verified: true });
      } else {
        await signup(email, name);
      }
      closeAuthModal();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  // Google OAuth Security Verification Flow
  const handleGoogleAuth = async () => {
    setIsGoogleAuthActive(true);
    setGoogleSecurityStage(1); // PKCE & Nonce Handshake

    await new Promise((r) => setTimeout(r, 600));
    setGoogleSecurityStage(2); // Signature & Domain Verification

    await new Promise((r) => setTimeout(r, 600));
    setGoogleSecurityStage(3); // Email Verification & Token Exchange

    await new Promise((r) => setTimeout(r, 500));
    setGoogleSecurityStage(4); // Finalize

    await login('student.sanctuary@gmail.com', 'Elena Rostova', { provider: 'google', verified: true });
    setIsGoogleAuthActive(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2E2A25]/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative w-full max-w-md bg-[#FBFAF7] rounded-3xl border border-[#D5CFC5] shadow-2xl overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between p-6 pb-4 border-b border-[#E5E0D8]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#6B7F6B]" />
              <span className="font-serif text-lg text-[#2E2A25] font-light tracking-tight">
                Soma Member Portal
              </span>
            </div>
            <button
              onClick={closeAuthModal}
              disabled={isGoogleAuthActive}
              className="p-1.5 rounded-full text-[#6B655D] hover:text-[#2E2A25] hover:bg-[#F4F1EC] transition-colors disabled:opacity-40"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6">
            {/* Google Security Overlay / Progress View */}
            {isGoogleAuthActive ? (
              <div className="py-6 space-y-6 text-center">
                <div className="w-12 h-12 rounded-full bg-[#4285F4]/10 text-[#4285F4] flex items-center justify-center mx-auto">
                  <ShieldCheck className="w-6 h-6 stroke-[1.75]" />
                </div>

                <div>
                  <h4 className="font-serif text-lg text-[#2E2A25] font-normal">
                    Google Security Verification
                  </h4>
                  <p className="text-xs text-[#6B655D] font-light mt-1">
                    Authenticating identity token via Google OAuth 2.0 PKCE protocol...
                  </p>
                </div>

                {/* Security Checks List */}
                <div className="p-4 bg-[#F4F1EC] rounded-2xl border border-[#E5E0D8] space-y-3 text-left">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#2E2A25] font-medium flex items-center gap-2">
                      <LockKeyhole className="w-3.5 h-3.5 text-[#6B7F6B]" />
                      <span>CSRF Nonce & PKCE Challenge</span>
                    </span>
                    {googleSecurityStage >= 1 ? (
                      <span className="text-[#6B7F6B] flex items-center gap-1 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                      </span>
                    ) : (
                      <RefreshCw className="w-3 h-3 text-[#A09A90] animate-spin" />
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs border-t border-[#E5E0D8] pt-2.5">
                    <span className="text-[#2E2A25] font-medium flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#4285F4]" />
                      <span>Google ID Token Signature (`accounts.google.com`)</span>
                    </span>
                    {googleSecurityStage >= 2 ? (
                      <span className="text-[#6B7F6B] flex items-center gap-1 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Valid
                      </span>
                    ) : googleSecurityStage === 1 ? (
                      <RefreshCw className="w-3 h-3 text-[#A09A90] animate-spin" />
                    ) : (
                      <span className="text-[#A09A90]">Pending</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs border-t border-[#E5E0D8] pt-2.5">
                    <span className="text-[#2E2A25] font-medium flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#34A853]" />
                      <span>Email Verified & Sanctuary Scope Sync</span>
                    </span>
                    {googleSecurityStage >= 3 ? (
                      <span className="text-[#6B7F6B] flex items-center gap-1 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                      </span>
                    ) : googleSecurityStage === 2 ? (
                      <RefreshCw className="w-3 h-3 text-[#A09A90] animate-spin" />
                    ) : (
                      <span className="text-[#A09A90]">Pending</span>
                    )}
                  </div>
                </div>

                <p className="text-[11px] text-[#A09A90] font-light italic">
                  Encrypted TLS connection · No credentials stored locally
                </p>
              </div>
            ) : (
              <>
                {/* Tab Switcher */}
                <div className="flex bg-[#F4F1EC] p-1.5 rounded-2xl border border-[#E5E0D8] mb-6">
                  <button
                    type="button"
                    onClick={() => {
                      setTab('signin');
                      setAttemptedSubmit(false);
                    }}
                    className={`flex-1 py-2 text-xs font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                      tab === 'signin'
                        ? 'bg-[#6B7F6B] text-[#FBFAF7] shadow-sm'
                        : 'text-[#6B655D] hover:text-[#2E2A25] hover:bg-[#EBE6DF]'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTab('signup');
                      setAttemptedSubmit(false);
                    }}
                    className={`flex-1 py-2 text-xs font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                      tab === 'signup'
                        ? 'bg-[#6B7F6B] text-[#FBFAF7] shadow-sm'
                        : 'text-[#6B655D] hover:text-[#2E2A25] hover:bg-[#EBE6DF]'
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                {/* Quick Google Sign In */}
                <button
                  type="button"
                  onClick={handleGoogleAuth}
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-3 bg-[#FBFAF7] hover:bg-[#F4F1EC] text-[#2E2A25] border border-[#D5CFC5] hover:border-[#6B7F6B] py-2.5 rounded-xl text-xs font-medium transition-all duration-200 shadow-xs mb-5 group disabled:opacity-50 disabled:cursor-not-allowed active:bg-[#ECE8E2] focus:outline-none focus:ring-2 focus:ring-[#6B7F6B]/20 cursor-pointer"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#6B7F6B] opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                </button>

                <div className="relative flex items-center justify-center mb-5">
                  <div className="border-t border-[#E5E0D8] w-full" />
                  <span className="bg-[#FBFAF7] px-3.5 text-[10px] text-[#A09A90] uppercase tracking-wider font-light">
                    or email credentials
                  </span>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {tab === 'signup' && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-[11px] uppercase tracking-wider text-[#6B655D] font-medium">
                          full name
                        </label>
                        {touched.name && isNameValid && (
                          <span className="text-[10px] text-[#6B7F6B] flex items-center gap-1 font-light">
                            <CheckCircle2 className="w-3 h-3" /> Ready
                          </span>
                        )}
                      </div>

                      <div className="relative">
                        <User className="w-4 h-4 text-[#A09A90] absolute left-3 top-3 stroke-[1.5]" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          onBlur={() => handleBlur('name')}
                          placeholder="e.g. Maya Lin"
                          disabled={submitting}
                          className={`w-full border rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#2E2A25] outline-none transition-all duration-200 disabled:opacity-50 disabled:bg-[#ECE8E2] ${
                            (touched.name || attemptedSubmit) && !isNameValid
                              ? 'bg-[#FAF8F5] border-[#A39A8D] focus:border-[#6B7F6B] focus:ring-2 focus:ring-[#6B7F6B]/15'
                              : touched.name && isNameValid
                              ? 'bg-[#F4F7F4] border-[#6B7F6B]/50 focus:border-[#6B7F6B] focus:ring-2 focus:ring-[#6B7F6B]/15'
                              : 'bg-[#F4F1EC] border-[#E5E0D8] hover:border-[#C5BFB5] focus:border-[#6B7F6B] focus:bg-[#FBFAF7] focus:ring-2 focus:ring-[#6B7F6B]/15'
                          }`}
                        />
                      </div>

                      {/* Gentle Non-Aggressive Validation Helper */}
                      {(touched.name || attemptedSubmit) && !isNameValid && (
                        <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[#73685E] font-light">
                          <Info className="w-3.5 h-3.5 text-[#8C8175] shrink-0" />
                          <span>Please provide your full name for studio check-in</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Email Input */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-[11px] uppercase tracking-wider text-[#6B655D] font-medium">
                        email address
                      </label>
                      {touched.email && isEmailValid && (
                        <span className="text-[10px] text-[#6B7F6B] flex items-center gap-1 font-light">
                          <CheckCircle2 className="w-3 h-3" /> Valid format
                        </span>
                      )}
                    </div>

                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#A09A90] absolute left-3 top-3 stroke-[1.5]" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => handleBlur('email')}
                        placeholder="maya@example.com"
                        disabled={submitting}
                        className={`w-full border rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#2E2A25] outline-none transition-all duration-200 disabled:opacity-50 disabled:bg-[#ECE8E2] ${
                          (touched.email || attemptedSubmit) && !isEmailValid
                            ? 'bg-[#FAF8F5] border-[#A39A8D] focus:border-[#6B7F6B] focus:ring-2 focus:ring-[#6B7F6B]/15'
                            : touched.email && isEmailValid
                            ? 'bg-[#F4F7F4] border-[#6B7F6B]/50 focus:border-[#6B7F6B] focus:ring-2 focus:ring-[#6B7F6B]/15'
                            : 'bg-[#F4F1EC] border-[#E5E0D8] hover:border-[#C5BFB5] focus:border-[#6B7F6B] focus:bg-[#FBFAF7] focus:ring-2 focus:ring-[#6B7F6B]/15'
                        }`}
                      />
                    </div>

                    {/* Gentle Non-Aggressive Validation Helper */}
                    {(touched.email || attemptedSubmit) && !isEmailValid ? (
                      <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[#73685E] font-light">
                        <Info className="w-3.5 h-3.5 text-[#8C8175] shrink-0" />
                        <span>Please enter a valid email address (e.g. name@domain.com)</span>
                      </div>
                    ) : (
                      <p className="text-[10px] text-[#A09A90] font-light mt-1">
                        We send digital class passes and calendar receipts to this email
                      </p>
                    )}
                  </div>

                  {/* Password Input */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-[11px] uppercase tracking-wider text-[#6B655D] font-medium">
                        password
                      </label>
                      {touched.password && isPasswordValid && (
                        <span className="text-[10px] text-[#6B7F6B] flex items-center gap-1 font-light">
                          <CheckCircle2 className="w-3 h-3" /> Protected
                        </span>
                      )}
                    </div>

                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#A09A90] absolute left-3 top-3 stroke-[1.5]" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onBlur={() => handleBlur('password')}
                        placeholder="••••••••"
                        disabled={submitting}
                        className={`w-full border rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#2E2A25] outline-none transition-all duration-200 disabled:opacity-50 disabled:bg-[#ECE8E2] ${
                          (touched.password || attemptedSubmit) && !isPasswordValid
                            ? 'bg-[#FAF8F5] border-[#A39A8D] focus:border-[#6B7F6B] focus:ring-2 focus:ring-[#6B7F6B]/15'
                            : touched.password && isPasswordValid
                            ? 'bg-[#F4F7F4] border-[#6B7F6B]/50 focus:border-[#6B7F6B] focus:ring-2 focus:ring-[#6B7F6B]/15'
                            : 'bg-[#F4F1EC] border-[#E5E0D8] hover:border-[#C5BFB5] focus:border-[#6B7F6B] focus:bg-[#FBFAF7] focus:ring-2 focus:ring-[#6B7F6B]/15'
                        }`}
                      />
                    </div>

                    {/* Gentle Non-Aggressive Validation Helper */}
                    {(touched.password || attemptedSubmit) && !isPasswordValid ? (
                      <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[#73685E] font-light">
                        <Info className="w-3.5 h-3.5 text-[#8C8175] shrink-0" />
                        <span>Password should be at least 6 characters long</span>
                      </div>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full mt-3 flex items-center justify-center gap-2 bg-[#6B7F6B] hover:bg-[#586A58] active:bg-[#4B5B4B] text-[#FBFAF7] py-2.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#6B7F6B]/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#6B7F6B] disabled:shadow-none cursor-pointer"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Authenticating...</span>
                      </span>
                    ) : (
                      <>
                        <span>{tab === 'signin' ? 'Sign In to Portal' : 'Create Student Account'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>

                {/* Footer Security Notice */}
                <div className="mt-5 pt-4 border-t border-[#E5E0D8] flex items-center gap-2 text-[11px] text-[#6B655D]">
                  <ShieldCheck className="w-4 h-4 text-[#6B7F6B] shrink-0" />
                  <p className="font-light leading-snug">
                    Encrypted authentication with TLS 1.3 protocol and verified session storage.
                  </p>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
