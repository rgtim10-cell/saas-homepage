"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started.",
    monthlyPrice: 29,
    yearlyPrice: 24,
    features: [
      "Up to 5 team members",
      "10 active workflows",
      "Basic analytics",
      "Email support",
      "5 GB storage",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    description: "For growing teams that need more power.",
    monthlyPrice: 79,
    yearlyPrice: 66,
    features: [
      "Up to 25 team members",
      "Unlimited workflows",
      "Advanced analytics & reports",
      "Priority support",
      "50 GB storage",
      "Custom integrations",
      "API access",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For organizations with advanced needs.",
    monthlyPrice: 199,
    yearlyPrice: 166,
    features: [
      "Unlimited team members",
      "Unlimited workflows",
      "Real-time analytics",
      "Dedicated account manager",
      "Unlimited storage",
      "Custom integrations",
      "SSO & SAML",
      "99.99% SLA",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="bg-surface py-24 sm:py-32 dark:bg-surface-dark">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-sm font-semibold tracking-wide text-primary">
            Pricing
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Simple, transparent pricing
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            No hidden fees. No surprises. Pick a plan that fits your team and
            scale as you grow.
          </p>

          {/* Billing toggle */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <span
              className={`text-sm font-medium ${!annual ? "text-foreground" : "text-muted"}`}
            >
              Monthly
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative h-7 w-12 rounded-full transition-colors ${
                annual ? "bg-primary" : "bg-border dark:bg-border-dark"
              }`}
              aria-label="Toggle annual billing"
            >
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow ${
                  annual ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium ${annual ? "text-foreground" : "text-muted"}`}
            >
              Annual{" "}
              <span className="text-xs font-semibold text-primary">
                Save 20%
              </span>
            </span>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`relative flex flex-col rounded-2xl border p-8 transition-shadow hover:shadow-xl ${
                plan.popular
                  ? "border-primary bg-background shadow-lg shadow-primary/10 dark:bg-background"
                  : "border-border bg-background dark:border-border-dark"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted">{plan.description}</p>
              </div>

              <div className="mt-6 flex items-baseline gap-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={annual ? "yearly" : "monthly"}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="text-5xl font-extrabold tracking-tight"
                  >
                    ${annual ? plan.yearlyPrice : plan.monthlyPrice}
                  </motion.span>
                </AnimatePresence>
                <span className="text-sm text-muted">/mo</span>
              </div>

              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-muted"
                  >
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition-colors ${
                  plan.popular
                    ? "bg-primary text-white hover:bg-primary-dark"
                    : "border border-border text-foreground hover:bg-surface dark:border-border-dark dark:hover:bg-surface-dark"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
