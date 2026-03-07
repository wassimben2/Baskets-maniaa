'use client';

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="max-w-5xl mx-auto px-6 py-14">
        <h1 className="text-5xl font-black text-stone-900">About Us</h1>
        <p className="mt-4 text-lg text-stone-600 leading-relaxed">
          Baskets Mania is a sneaker store focused on one thing: helping people find the right pair quickly.
          We curate trusted models, keep our catalog updated from the admin dashboard, and make ordering simple.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-stone-200 p-6">
            <h2 className="text-xl font-bold text-stone-900">Our Mission</h2>
            <p className="mt-3 text-stone-600">
              Deliver authentic-looking style, clear pricing, and smooth shopping from first click to delivery.
            </p>
          </article>

          <article className="rounded-2xl border border-stone-200 p-6">
            <h2 className="text-xl font-bold text-stone-900">What We Value</h2>
            <p className="mt-3 text-stone-600">
              Transparency, fast support, and product quality. No hidden steps, no fake promotions.
            </p>
          </article>

          <article className="rounded-2xl border border-stone-200 p-6">
            <h2 className="text-xl font-bold text-stone-900">Customer First</h2>
            <p className="mt-3 text-stone-600">
              Every order matters. We use your feedback to improve stock, sizing options, and service.
            </p>
          </article>
        </div>
      </section>
      <Footer />
    </main>
  );
}
