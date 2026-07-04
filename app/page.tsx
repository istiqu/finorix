"use client"

import { useState } from "react"
import { RegistrationForm } from "@/components/registration-form"
import { SuccessScreen } from "@/components/success-screen"

export default function Page() {
  const [orderId, setOrderId] = useState<string | null>(null)

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      {orderId ? (
        <SuccessScreen orderId={orderId} />
      ) : (
        <RegistrationForm onSuccess={setOrderId} />
      )}
    </main>
  )
}
