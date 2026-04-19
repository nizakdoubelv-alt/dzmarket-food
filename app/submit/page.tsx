"use client";

import React, { useState } from "react";
import { Link, useRouter } from "next/navigation"; // Note: Link is a component, useRouter is a hook
import { CheckCircle, Upload, Camera, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function SubmitPage() {
  const router = useRouter();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call since we have no backend in MVP
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle size={40} />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Request Submitted!</h1>
        <p className="mt-4 text-gray-600">
          Your food listing has been sent for review. We will contact you on WhatsApp once it is live on DzMarket.
        </p>
        <Button
          variant="primary"
          className="mt-8 px-8 py-6"
          onClick={() => router.push("/")}
        >
          Return Home
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#FF4D2D] transition-colors">
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Sell Your Homemade Food</h1>
      </div>

      <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Your Full Name</label>
            <Input placeholder="e.g. Fatima Zahra" required />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">WhatsApp Number</label>
            <Input placeholder="213XXXXXXXX" required />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">City / Wilaya</label>
            <Input placeholder="e.g. Sétif" required />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Food Name</label>
            <Input placeholder="e.g. Couscous Royal" required />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label className="text-sm font-medium text-gray-700">Price (DA)</label>
            <Input placeholder="e.g. 500 DA" required />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label className="text-sm font-medium text-gray-700">Description</label>
            <textarea
              className="flex min-h-[120px] w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D2D] focus-visible:ring-offset-2"
              placeholder="Describe your dish, ingredients, and what makes it special..."
              required
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label className="text-sm font-medium text-gray-700">Food Image URL</label>
            <div className="relative">
              <Input placeholder="https://images.unsplash.com/..." required />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Camera size={18} />
              </div>
            </div>
            <p className="text-xs text-gray-400">For the MVP, please provide a direct link to a high-quality image.</p>
          </div>

          <div className="sm:col-span-2 mt-4">
            <Button variant="primary" size="lg" className="w-full py-6 text-lg font-bold">
              Submit Listing
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
