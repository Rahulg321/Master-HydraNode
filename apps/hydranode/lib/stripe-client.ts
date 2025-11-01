"use client";

import { loadStripe, Stripe } from "@stripe/stripe-js";

// Singleton pattern to ensure Stripe is only loaded once
let stripePromise: Promise<Stripe | null> | null = null;

export const getStripe = (): Promise<Stripe | null> => {
  // Only load Stripe on the client side
  if (typeof window === "undefined") {
    return Promise.resolve(null);
  }

  if (!stripePromise) {
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    
    if (!publishableKey) {
      console.warn("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not set");
      return Promise.resolve(null);
    }

    stripePromise = loadStripe(publishableKey);
  }

  return stripePromise;
};

