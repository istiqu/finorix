"use client"

import type React from "react"
import { useMemo, useRef, useState } from "react"
import { ChevronDown, TriangleAlert, ImagePlus, X } from "lucide-react"
import {
  PLANS,
  PAYMENT_METHODS,
  generateOrderId,
  isValidEmail,
} from "@/lib/checkout-data"
import { CopyButton } from "@/components/copy-button"

export function RegistrationForm({
  onSuccess,
}: {
  onSuccess: (orderId: string) => void
}) {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [emailBlurred, setEmailBlurred] = useState(false)
  const [phone, setPhone] = useState("")
  const [planId, setPlanId] = useState("")
  const [paymentId, setPaymentId] = useState("")
  const [addressLoading, setAddressLoading] = useState(false)
  const [txDetails, setTxDetails] = useState("")
  const [proofPreview, setProofPreview] = useState<string | null>(null)
  const [proofName, setProofName] = useState<string | null>(null)
  const [paidChecked, setPaidChecked] = useState(false)
  const [termsChecked, setTermsChecked] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const fileInputRef = useRef<HTMLInputElement>(null)

  const selectedPlan = useMemo(
    () => PLANS.find((p) => p.id === planId),
    [planId],
  )
  const selectedPayment = useMemo(
    () => PAYMENT_METHODS.find((m) => m.id === paymentId),
    [paymentId],
  )

  function handlePaymentChange(id: string) {
    setPaymentId(id)
    setAddressLoading(true)
    setTimeout(() => setAddressLoading(false), 1200)
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setProofName(file.name)
    const reader = new FileReader()
    reader.onload = () => setProofPreview(reader.result as string)
    reader.readAsDataURL(file)
    clearError("proof")
  }

  function removeProof() {
    setProofPreview(null)
    setProofName(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const emailInvalid = emailBlurred && email.length > 0 && !isValidEmail(email)

  function validate() {
    const next: Record<string, string> = {}
    if (!fullName.trim()) next.fullName = "Full name is required"
    if (!email.trim()) next.email = "Email address is required"
    else if (!isValidEmail(email)) next.email = "Invalid email address"
    if (!phone.trim()) next.phone = "Phone number is required"
    if (!planId) next.plan = "Please select a subscription plan"
    if (!paymentId) next.payment = "Please select a payment method"
    if (!proofPreview) next.proof = "Please attach a payment screenshot"
    if (!txDetails.trim()) next.txDetails = "Transaction ID or details is required"
    if (!paidChecked) next.paid = "Please confirm you have paid the exact amount"
    if (!termsChecked) next.terms = "Please accept the Terms of Service"
    return next
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (isSubmitting) return
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setIsSubmitting(true)
    setTimeout(() => {
      onSuccess(generateOrderId(10))
    }, 1800)
  }

  function clearError(key: string) {
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const fieldClass =
    "w-full rounded-lg border border-input bg-secondary/40 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"

  const selectClass =
    "w-full cursor-pointer appearance-none rounded-lg border border-primary/50 bg-primary/10 px-3.5 py-2.5 pr-10 text-sm font-medium text-foreground outline-none transition-colors hover:border-primary hover:bg-primary/15 focus:border-primary focus:ring-2 focus:ring-primary/40 [&>option]:bg-card [&>option]:text-foreground"

  const errorClass =
    "border-destructive focus:border-destructive focus:ring-destructive/30"

  const FieldError = ({ id, message }: { id: string; message?: string }) =>
    message ? (
      <p
        id={id}
        className="flex items-center gap-1.5 text-xs font-medium text-destructive"
      >
        <TriangleAlert className="size-3.5" aria-hidden="true" />
        {message}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-md">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-8">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-card-foreground">
            Finorix Pro
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Advanced Trading Solution
          </p>
        </header>

        {/* Personal details */}
        <div className="mt-8 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="text-sm font-medium text-card-foreground">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value)
                clearError("fullName")
              }}
              placeholder="John Doe"
              className={`${fieldClass} ${errors.fullName ? errorClass : ""}`}
              autoComplete="name"
              aria-invalid={!!errors.fullName}
            />
            <FieldError id="fullName-error" message={errors.fullName} />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm font-medium text-card-foreground">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                clearError("email")
              }}
              onBlur={() => setEmailBlurred(true)}
              placeholder="you@example.com"
              className={`${fieldClass} ${emailInvalid || errors.email ? errorClass : ""}`}
              autoComplete="email"
              aria-invalid={emailInvalid || !!errors.email}
              aria-describedby={emailInvalid || errors.email ? "email-error" : undefined}
            />
            <FieldError
              id="email-error"
              message={errors.email ?? (emailInvalid ? "Invalid email address" : undefined)}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="phone" className="text-sm font-medium text-card-foreground">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value)
                clearError("phone")
              }}
              placeholder="+1 555 000 0000"
              className={`${fieldClass} ${errors.phone ? errorClass : ""}`}
              autoComplete="tel"
              aria-invalid={!!errors.phone}
            />
            <FieldError id="phone-error" message={errors.phone} />
          </div>
        </div>

        {/* Subscription */}
        <div className="mt-6 space-y-1.5">
          <label htmlFor="plan" className="text-sm font-medium text-card-foreground">
            Subscription Period
          </label>
          <div className="relative">
            <select
              id="plan"
              value={planId}
              onChange={(e) => {
                setPlanId(e.target.value)
                clearError("plan")
              }}
              className={`${selectClass} ${planId ? "" : "text-muted-foreground"} ${errors.plan ? errorClass : ""}`}
              aria-invalid={!!errors.plan}
            >
              <option value="" disabled>
                Select a subscription plan
              </option>
              {PLANS.map((p) => (
                <option key={p.id} value={p.id} className="text-foreground">
                  {p.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-primary"
              aria-hidden="true"
            />
          </div>
          <FieldError id="plan-error" message={errors.plan} />
        </div>

        {/* Selected plan price display */}
        {selectedPlan && (
          <div className="mt-4 rounded-xl border border-border bg-secondary/40 p-5 text-center">
            <p className="text-4xl font-bold tracking-tight text-primary">
              ${selectedPlan.price}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {selectedPlan.label} · {selectedPlan.period}
            </p>
          </div>
        )}

        {/* Divider */}
        <div className="my-6 h-px bg-border" />

        {/* Payment */}
        <div className="space-y-1.5">
          <label htmlFor="payment" className="text-sm font-medium text-card-foreground">
            Select Payment Method
          </label>
          <div className="relative">
            <select
              id="payment"
              value={paymentId}
              onChange={(e) => {
                handlePaymentChange(e.target.value)
                clearError("payment")
              }}
              className={`${selectClass} ${paymentId ? "" : "text-muted-foreground"} ${errors.payment ? errorClass : ""}`}
              aria-invalid={!!errors.payment}
            >
              <option value="" disabled>
                Choose how you want to pay
              </option>
              {PAYMENT_METHODS.map((m) => (
                <option key={m.id} value={m.id} className="text-foreground">
                  {m.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-primary"
              aria-hidden="true"
            />
          </div>
          <FieldError id="payment-error" message={errors.payment} />
        </div>

        {/* Payment details */}
        {selectedPayment && (
          <div className="mt-4 rounded-xl border border-border bg-secondary/40 p-4">
            {addressLoading ? (
              <div className="flex items-center justify-center gap-3 py-4">
                <span
                  className="size-5 animate-spin rounded-full border-2 border-primary/30 border-t-primary"
                  aria-hidden="true"
                />
                <span className="text-sm text-muted-foreground">
                  Loading payment address...
                </span>
              </div>
            ) : (
              <>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {selectedPayment.network}
                </p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="min-w-0 break-all font-mono text-sm text-card-foreground">
                    {selectedPayment.address}
                  </p>
                  <CopyButton value={selectedPayment.address} label="Copy" />
                </div>
              </>
            )}
          </div>
        )}

        {/* Payment proof upload */}
        <div className="mt-4 space-y-1.5">
          <label className="text-sm font-medium text-card-foreground">
            Payment Screenshot
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="proof-upload"
          />
          {proofPreview ? (
            <div className="relative overflow-hidden rounded-xl border border-border bg-secondary/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={proofPreview || "/placeholder.svg"}
                alt={proofName ?? "Payment screenshot preview"}
                className="max-h-40 w-full object-contain"
              />
              <button
                type="button"
                onClick={removeProof}
                className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-background/80 text-foreground shadow-md transition-colors hover:bg-background"
                aria-label="Remove screenshot"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed bg-secondary/40 px-4 py-5 text-center transition-colors hover:border-primary/60 hover:bg-primary/5 ${errors.proof ? "border-destructive" : "border-input"}`}
            >
              <ImagePlus className="size-5 text-primary" aria-hidden="true" />
              <span className="text-xs font-medium text-card-foreground">
                Attach payment screenshot
              </span>
              <span className="text-[11px] text-muted-foreground">
                PNG, JPG up to 10MB
              </span>
            </button>
          )}
          <FieldError id="proof-error" message={errors.proof} />
        </div>

        {/* Transaction ID or details */}
        <div className="mt-4 space-y-1.5">
          <label
            htmlFor="txDetails"
            className="text-sm font-medium text-card-foreground"
          >
            Transaction ID or Details
          </label>
          <textarea
            id="txDetails"
            value={txDetails}
            onChange={(e) => {
              setTxDetails(e.target.value)
              clearError("txDetails")
            }}
            rows={2}
            placeholder="Enter your transaction ID or payment details"
            className={`${fieldClass} resize-none ${errors.txDetails ? errorClass : ""}`}
            aria-invalid={!!errors.txDetails}
          />
          <FieldError id="txDetails-error" message={errors.txDetails} />
        </div>

        {/* Important notice */}
        <div className="mt-4 flex gap-2.5 rounded-xl border border-destructive/40 bg-destructive/10 p-3.5">
          <TriangleAlert
            className="mt-0.5 size-4 shrink-0 text-destructive"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-card-foreground">
            Pay exact amount and take screenshot (transaction details should be
            visible). Do not Complete Registration without confirming the
            payment.
          </p>
        </div>

        {/* Checkboxes */}
        <div className="mt-6 space-y-3">
          <div className="space-y-1.5">
            <label className="flex cursor-pointer items-start gap-3 text-sm text-card-foreground">
              <input
                type="checkbox"
                checked={paidChecked}
                onChange={(e) => {
                  setPaidChecked(e.target.checked)
                  clearError("paid")
                }}
                className="mt-0.5 size-4 shrink-0 accent-primary"
              />
              <span>I have paid the exact amount</span>
            </label>
            <FieldError id="paid-error" message={errors.paid} />
          </div>
          <div className="space-y-1.5">
            <label className="flex cursor-pointer items-start gap-3 text-sm text-card-foreground">
              <input
                type="checkbox"
                checked={termsChecked}
                onChange={(e) => {
                  setTermsChecked(e.target.checked)
                  clearError("terms")
                }}
                className="mt-0.5 size-4 shrink-0 accent-primary"
              />
              <span>I agree to the Terms of Service and Privacy Policy.</span>
            </label>
            <FieldError id="terms-error" message={errors.terms} />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isSubmitting ? (
            <>
              <span
                className="size-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
                aria-hidden="true"
              />
              Processing Registration...
            </>
          ) : (
            "Confirm Registration"
          )}
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        {"\u00A9"} 2026 Finorix — All rights reserved
      </p>
    </form>
  )
}
