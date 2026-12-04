"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { siteConfig } from "@/config/site";

const RAZORPAY_KEY_ID =
  process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ||
  "rzp_test_RwByZXDLM5sIqM";

const donationAmounts = [500, 1000, 2500, 5000, 10000];

const donationBenefits = [
  {
    title: "Medical Care & Healthcare",
    description:
      "Support medical camps, health screenings and medical assistance for people in need.",
    icon: "/images/icons/initiatives/medical-camp.png",
  },
  {
    title: "Mission Vidya",
    description:
      "Help children continue their education with school bags, books and learning materials.",
    icon: "/images/icons/initiatives/mission-vidya.png",
  },
  {
    title: "Food Seva",
    description:
      "Provide nutritious meals to underserved families and communities.",
    icon: "/images/icons/initiatives/food-seva.png",
  },
  {
    title: "Temple & Community Welfare",
    description:
      "Support temple services, spiritual activities and community development.",
    icon: "/images/icons/initiatives/temple-welfare.png",
  },
];

interface RazorpayResponse {
  razorpay_payment_id: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  notes: {
    message: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpayResponse) => void;
  modal: {
    ondismiss: () => void;
  };
}

type RazorpayWindow = Window & {
  Razorpay?: new (options: RazorpayOptions) => {
    open: () => void;
    on: (
      event: string,
      callback: () => void
    ) => void;
  };
};

const formatAmount = (amount: number) =>
  amount.toLocaleString("en-IN");

const inputClass = `
  w-full rounded-xl border border-border
  bg-surface px-4 py-3 text-sm
  text-foreground outline-none
  placeholder:text-muted
  focus:border-primary focus:ring-1
  focus:ring-primary transition-colors
`;

const labelClass =
  "mb-2 block text-sm font-semibold text-secondary";

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] =
    useState<number | "custom">(1000);

  const [customAmount, setCustomAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [scriptReady, setScriptReady] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [paymentId, setPaymentId] = useState("");

  const amount =
    selectedAmount === "custom"
      ? Number(customAmount)
      : selectedAmount;

  const isValidAmount =
    Number.isSafeInteger(amount * 100) &&
    Number.isSafeInteger(amount) &&
    amount >= 1;

  const handleDonation = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (processing) return;

    setError("");
    setPaymentId("");

    if (!isValidAmount) {
      setError("Please enter a valid donation amount.");
      return;
    }

    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and email.");
      return;
    }

    if (!RAZORPAY_KEY_ID.startsWith("rzp_test_")) {
      setError("Only Razorpay test mode is enabled.");
      return;
    }

    const Razorpay = (window as RazorpayWindow).Razorpay;

    if (!Razorpay) {
      setError(
        "Payment service is unavailable. Please try again."
      );
      return;
    }

    const themeColor =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--color-primary")
        .trim() || "#627444";

    const options: RazorpayOptions = {
      key: RAZORPAY_KEY_ID,
      amount: amount * 100,
      currency: "INR",
      name: siteConfig.name,
      description: "Foundation Donation - Test Mode",

      prefill: {
        name: name.trim(),
        email: email.trim(),
        contact: phone.trim(),
      },

      notes: {
        message: message.trim(),
      },

      theme: {
        color: themeColor,
      },

      handler: (response) => {
        setPaymentId(response.razorpay_payment_id);
        setError("");
        setProcessing(false);
      },

      modal: {
        ondismiss: () => {
          setProcessing(false);
        },
      },
    };

    try {
      setProcessing(true);

      const checkout = new Razorpay(options);

      checkout.on("payment.failed", () => {
        setError(
          "Test payment failed. Please try again."
        );
        setProcessing(false);
      });

      checkout.open();
    } catch {
      setError("Unable to open Razorpay Checkout.");
      setProcessing(false);
    }
  };

  const fillTestDetails = () => {
    setName("Test Donor");
    setEmail("donor@example.com");
    setPhone("9999999999");
    setMessage("Test donation");
    setError("");
    setPaymentId("");
  };

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
        onError={() => {
          setScriptReady(false);
          setError("Unable to load Razorpay Checkout.");
        }}
      />

      <main className="bg-background">

        {/* Page Heading */}
        <section className="border-b border-border bg-background-alt">
          <div className="mx-auto max-w-[1320px] px-gutter py-8 sm:py-10">

            <nav
              aria-label="Breadcrumb"
              className="mb-5 text-sm text-muted"
            >
              <Link
                href="/"
                className="transition-colors hover:text-primary"
              >
                Home
              </Link>

              <span className="sm-1">/</span>

              <span className="font-medium text-primary">
                Donate Now
              </span>
            </nav>

            <div className="mx-auto max-w-3xl text-center">

              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">
                Support Our Mission
              </p>

              <h1 className="font-heading text-3xl font-bold text-secondary sm:text-4xl lg:text-5xl">
                Donate Now
              </h1>

              <div className="mx-auto my-4 h-1 w-16 rounded-full bg-accent" />

              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Your contribution helps bring education,
                healthcare, food and hope to communities
                in need.
              </p>

            </div>
          </div>
        </section>

        {/* Donation Content */}
        <section className="mx-auto max-w-[1320px] px-gutter py-8 lg:py-12">

          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">

            {/* Left Column */}
            <div>

              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">
                Why Donate?
              </p>

              <h2 className="font-heading text-2xl font-bold leading-snug text-secondary sm:text-3xl">
                Your kindness can make a meaningful difference.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Join {siteConfig.name} in supporting
                education, healthcare, food distribution
                and community welfare.
              </p>

              {/* Donation Benefits */}
              <div className="mt-6 divide-y divide-border">

                {donationBenefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="flex items-center gap-4 py-5"
                  >
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-full border border-border bg-background sm:size-20">

                      <Image
                        src={benefit.icon}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-contain"
                      />

                    </div>

                    <div className="min-w-0">

                      <h3 className="font-heading text-base font-bold text-secondary">
                        {benefit.title}
                      </h3>

                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {benefit.description}
                      </p>

                    </div>
                  </div>
                ))}

              </div>

              {/* Impact Section */}
              <div className="mt-6 rounded-card bg-primary p-6 text-background">

                <p className="text-xs font-semibold uppercase tracking-widest">
                  Our Impact
                </p>

                <h3 className="mt-2 font-heading text-xl font-bold">
                  Together for Education, Care & Change.
                </h3>

                <p className="mt-3 text-sm leading-relaxed opacity-90">
                  Every contribution helps us continue
                  our initiatives and support communities
                  in need.
                </p>

                <Link
                  href="/initiatives/"
                  className="mt-5 inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-secondary transition-opacity hover:opacity-90"
                >
                  Explore Our Initiatives
                </Link>

              </div>
            </div>

            {/* Right Column - Donation Form */}
            <div className="rounded-card border border-border bg-surface p-5 shadow-card sm:p-8">

              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
                Make a Contribution
              </p>

              <h2 className="font-heading text-2xl font-bold text-secondary">
                Choose Donation Amount
              </h2>

              <p className="mt-2 text-sm text-muted">
                Powered by Razorpay
              </p>

              {/* Temporary Test Mode Section */}
              <div className="mt-4 rounded-xl border border-accent bg-background-alt p-4">

                <div className="flex flex-wrap items-center justify-between gap-2">

                  <span className="text-xs font-bold uppercase tracking-wide text-secondary">
                    Razorpay Test Mode
                  </span>

                  <button
                    type="button"
                    onClick={fillTestDetails}
                    disabled={processing}
                    className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    Fill Test Details
                  </button>

                </div>

                <p className="mt-2 text-xs leading-relaxed text-muted">
                  This is a test payment environment.
                  No real money will be deducted.
                </p>

              </div>

              <form
                onSubmit={handleDonation}
                className="mt-6 space-y-5"
              >

                <fieldset
                  disabled={processing}
                  className="space-y-5"
                >

                  {/* Preset Amounts */}
                  <div>

                    <p className={labelClass}>
                      Select Amount (INR) *
                    </p>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                      {donationAmounts.map((value) => (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={selectedAmount === value}
                          onClick={() =>
                            setSelectedAmount(value)
                          }
                          className={`
                            rounded-xl border px-3 py-3
                            text-sm font-semibold
                            transition-colors
                            ${
                              selectedAmount === value
                                ? "border-primary bg-primary text-background"
                                : "border-border bg-background text-secondary hover:border-primary"
                            }
                          `}
                        >
                          ₹{formatAmount(value)}
                        </button>
                      ))}

                      <button
                        type="button"
                        aria-pressed={selectedAmount === "custom"}
                        onClick={() =>
                          setSelectedAmount("custom")
                        }
                        className={`
                          rounded-xl border px-3 py-3
                          text-sm font-semibold
                          transition-colors
                          ${
                            selectedAmount === "custom"
                              ? "border-primary bg-primary text-background"
                              : "border-border bg-background text-secondary hover:border-primary"
                          }
                        `}
                      >
                        Custom
                      </button>

                    </div>
                  </div>

                  {/* Custom Amount */}
                  {selectedAmount === "custom" && (
                    <div>

                      <label
                        htmlFor="customAmount"
                        className={labelClass}
                      >
                        Enter Custom Amount (₹) *
                      </label>

                      <input
                        id="customAmount"
                        type="number"
                        min="1"
                        step="1"
                        required
                        value={customAmount}
                        onChange={(event) =>
                          setCustomAmount(event.target.value)
                        }
                        placeholder="Enter amount in INR"
                        className={inputClass}
                      />

                    </div>
                  )}

                  {/* Donor Name */}
                  <div>

                    <label
                      htmlFor="donorName"
                      className={labelClass}
                    >
                      Full Name *
                    </label>

                    <input
                      id="donorName"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={name}
                      onChange={(event) =>
                        setName(event.target.value)
                      }
                      placeholder="Enter your full name"
                      className={inputClass}
                    />

                  </div>

                  {/* Donor Email */}
                  <div>

                    <label
                      htmlFor="donorEmail"
                      className={labelClass}
                    >
                      Email Address *
                    </label>

                    <input
                      id="donorEmail"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(event) =>
                        setEmail(event.target.value)
                      }
                      placeholder="you@example.com"
                      className={inputClass}
                    />

                  </div>

                  {/* Donor Phone */}
                  <div>

                    <label
                      htmlFor="donorPhone"
                      className={labelClass}
                    >
                      Phone Number
                    </label>

                    <input
                      id="donorPhone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(event) =>
                        setPhone(event.target.value)
                      }
                      placeholder="+91 XXXXX XXXXX"
                      className={inputClass}
                    />

                  </div>

                  {/* Optional Message */}
                  <div>

                    <label
                      htmlFor="donorMessage"
                      className={labelClass}
                    >
                      Message / Dedication (Optional)
                    </label>

                    <textarea
                      id="donorMessage"
                      rows={3}
                      maxLength={250}
                      value={message}
                      onChange={(event) =>
                        setMessage(event.target.value)
                      }
                      placeholder="Leave a message..."
                      className={`${inputClass} resize-y`}
                    />

                  </div>

                </fieldset>

                {/* Donation Summary */}
                <div className="flex items-center justify-between rounded-xl border border-border bg-background p-4">

                  <span className="text-sm font-semibold text-secondary">
                    Total Donation
                  </span>

                  <span className="font-heading text-xl font-bold text-primary">
                    ₹{formatAmount(isValidAmount ? amount : 0)}
                  </span>

                </div>

                {/* Payment Error */}
                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                  >
                    {error}
                  </p>
                )}

                {/* Test Payment Response */}
                {paymentId && (
                  <div
                    role="status"
                    className="rounded-xl border border-primary bg-background p-4 text-sm text-primary"
                  >

                    <p className="font-bold">
                      Test payment response received.
                    </p>

                    <p className="mt-2 break-all">
                      Payment ID: {paymentId}
                    </p>

                    <p className="mt-2 text-xs">
                      Payment has not been verified
                      by a secure payment server.
                    </p>

                  </div>
                )}

                {/* Donate Now Button */}
                <button
                  type="submit"
                  disabled={
                    processing ||
                    !scriptReady ||
                    !isValidAmount
                  }
                  className="
                    w-full rounded-full bg-accent
                    px-5 py-4 text-base font-bold
                    text-secondary transition-opacity
                    hover:opacity-90
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                >
                  {processing
                    ? "Processing..."
                    : !scriptReady
                      ? "Loading Payment Service..."
                      : `Donate ₹${formatAmount(
                          isValidAmount ? amount : 0
                        )} via Razorpay`}
                </button>

                <p className="text-center text-xs leading-relaxed text-muted">
                  UPI, Credit / Debit Cards, Net Banking
                  and Wallets, subject to availability.
                </p>

              </form>
            </div>
          </div>
        </section>

        {/* Alternative Donation Methods */}
        <section className="border-t border-border bg-background-alt">

          <div className="mx-auto max-w-[1320px] px-gutter py-8 lg:py-12">

            <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">

              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
                Other Ways to Give
              </p>

              <h2 className="font-heading text-2xl font-bold text-secondary">
                Direct Bank Transfer & UPI
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Please contact our foundation for verified
                bank account and UPI details.
              </p>

              <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                {[
                  {
                    label: "Account Name",
                    value: siteConfig.name,
                  },
                  {
                    label: "Account Number",
                    value: "Available on request",
                  },
                  {
                    label: "IFSC Code",
                    value: "Available on request",
                  },
                  {
                    label: "UPI ID",
                    value: "Available on request",
                  },
                ].map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-xl border border-border bg-background p-4"
                  >

                    <dt className="text-xs font-semibold text-muted">
                      {detail.label}
                    </dt>

                    <dd className="mt-2 break-words text-sm font-bold text-secondary">
                      {detail.value}
                    </dd>

                  </div>
                ))}

              </dl>

              <Link
                href="/contact/"
                className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
              >
                Contact Us for Assistance
              </Link>

            </div>
          </div>
        </section>

      </main>
    </>
  );
}