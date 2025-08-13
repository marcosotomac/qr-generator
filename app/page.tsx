"use client"
import { QRGenerator } from "@/components/qr-generator"

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      <QRGenerator />
    </main>
  )
}
