/**
 * Contact tutor modal.
 * Shown when student clicks "Contact Tutor" on a profile page.
 * Handles lead creation and credit deduction via API.
 */
"use client";

import { useState } from "react";
import { TutorProfile } from "@/types";
import { contactTutor } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

interface ContactModalProps {
  tutor: TutorProfile;
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ tutor, isOpen, onClose }: ContactModalProps) {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      await contactTutor(tutor.id, message || undefined);
      setStatus("success");
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err.message || "Failed to contact tutor. Please try again.");
    }
  };

  const handleClose = () => {
    setStatus("idle");
    setMessage("");
    setErrorMsg("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {status === "success" ? (
          /* Success state */
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Request Sent Successfully!
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              {tutor.user.name} will receive your message and respond within{" "}
              {tutor.responseTime || "24 hours"}.
            </p>
            <button onClick={handleClose} className="btn-primary">
              Done
            </button>
          </div>
        ) : (
          /* Form state */
          <>
            <div className="flex items-center gap-3 mb-5">
              <img
                src={
                  tutor.user.avatarUrl ||
                  `https://api.dicebear.com/7.x/initials/svg?seed=${tutor.user.name}`
                }
                alt={tutor.user.name}
                className="w-12 h-12 rounded-full border-2 border-slate-100"
              />
              <div>
                <h3 className="font-semibold text-slate-900">
                  Contact {tutor.user.name}
                </h3>
                <p className="text-sm text-slate-500">
                  {formatCurrency(tutor.hourlyRate)}/hr •{" "}
                  {tutor.city}
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 mb-4">
              <p className="text-xs text-amber-700">
                <strong>1 credit</strong> will be deducted from your balance to
                unlock this tutor&apos;s contact details.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Your Message (optional)
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi, I'm looking for help with..."
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm
                           focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent
                           resize-none"
              />

              {errorMsg && (
                <p className="mt-2 text-sm text-red-600">{errorMsg}</p>
              )}

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-primary flex-1"
                >
                  {status === "loading" ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Contact Tutor"
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
