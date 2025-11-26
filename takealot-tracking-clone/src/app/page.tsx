"use client";

import React from "react";
import { Menu, Search, ShoppingCart, MessageSquare, Facebook, Twitter, Instagram } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-dvh bg-[#f6f6f6] text-[#333]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto flex h-14 max-w-md items-center justify-between px-3">
          <a href="https://www.takealot.com" aria-label="menu" className="p-1 text-[#333]">
            <Menu className="h-6 w-6" />
          </a>
          <a href="https://www.takealot.com" aria-label="Takealot Home">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Takealot_logo.svg/2560px-Takealot_logo.svg.png"
              alt="takealot"
              className="h-6 w-auto"
            />
          </a>
          <div className="flex items-center gap-3">
            <button aria-label="search" className="p-1 text-[#333]">
              <Search className="h-6 w-6" />
            </button>
            <button aria-label="cart" className="p-1 text-[#333]">
              <ShoppingCart className="h-6 w-6" />
            </button>
          </div>
        </div>
        <div className="mx-auto max-w-md border-t border-[#e6e6e6] bg-white">
          <div className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="font-medium">Tracking</span>
            <a href="#" className="text-xs font-medium text-[#1079BF]">
              View All Orders
            </a>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-md bg-white">
        <section className="px-4 pb-4 pt-3">
          <p className="text-[11px] text-[#6b7280]">Order #194449671</p>
          <h1 className="mt-1 text-[15px] font-semibold text-[#111]">
            Delivery Sun, 07 Dec 2025 before 17h00
          </h1>

          {/* Alert */}
          <div className="mt-3 rounded border-l-4 border-[#4fb27c] bg-[#e8f7ee] p-3 text-sm text-[#1f5d3f]">
            <p className="font-semibold">Delivery Delayed</p>
            <p className="mt-1 text-[13px] leading-snug text-[#225e46]">
              The exceptional volume of Black Friday orders is causing logistical delays. Your order is still being processed and will be shipped as soon as possible.
            </p>
          </div>
        </section>

        {/* Product banner */}
        <section className="w-full">
          <div className="h-8 w-full bg-[#eaf6ff]" />
          <div className="relative flex w-full items-center justify-center bg-[#e3f2fc] py-6">
            <div className="absolute inset-0 bg-gradient-to-b from-[#e3f2fc] via-[#e3f2fc] to-[#eff7fe]" />
            <img
              src="https://takealot-promo-blackfriday.myshopify.com/cdn/shop/files/tt.png?v=1763020138&width=1600"
              alt="Product"
              className="relative z-10 h-28 w-auto"
            />
          </div>
          <div className="h-8 w-full bg-[#f2f7fb]" />
        </section>

        {/* Timeline */}
        <section className="px-4 pb-10 pt-6">
          <div className="relative pl-6">
            {/* Vertical track */}
            <div className="absolute left-2 top-0 bottom-0 w-1 rounded bg-[#e5e7eb]" />
            {/* Progress portion */}
            <div className="absolute left-2 top-0 h-[88px] w-1 rounded bg-[#1079BF]" />

            {/* Step 1 */}
            <div className="relative mb-10 pl-8">
              <span className="absolute left-0 top-0 h-3 w-3 rounded-full border-2 border-white bg-[#1079BF] shadow" />
              <p className="text-[15px] font-semibold text-[#111]">Order paid</p>
            </div>

            {/* Step 2 */}
            <div className="relative mb-10 pl-8">
              <span className="absolute left-0 top-0 h-3 w-3 rounded-full border-2 border-white bg-[#9ca3af]" />
              <p className="text-[15px] font-semibold text-[#111]">Shipped</p>
              <p className="mt-1 text-sm text-[#6b7280]"><span className="inline-block pr-1">•</span>1 Parcel</p>
            </div>

            {/* Step 3 */}
            <div className="relative pl-8">
              <span className="absolute left-0 top-0 h-3 w-3 rounded-full border-2 border-white bg-[#d1d5db]" />
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[#1f8f3a]">
                Delivery by 07 December 2025
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA / Footer */}
        <section className="bg-white">
          {/* Courier bar */}
          <div className="border-t border-b border-[#e6e6e6] py-3 text-center text-[11px] font-medium tracking-wide text-[#9ca3af]">
            COURIER: TAKEALOT DELIVERY TEAM
          </div>

          {/* Takealot Now banner (recreated) */}
          <div className="px-4 py-5">
            <div className="mx-auto max-w-md rounded-lg bg-gradient-to-r from-[#138dd6] to-[#1079BF] p-4 text-white shadow">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 rounded bg-white/95 px-2 py-1 text-[#1079BF]">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Takealot_logo.svg/512px-Takealot_logo.svg.png"
                      alt="takealot"
                      className="h-4 w-auto"
                    />
                    <span className="text-sm font-extrabold lowercase">now</span>
                  </div>
                  <div className="text-left">
                    <div className="text-base font-bold leading-4">Delivered in</div>
                    <div className="-mt-0.5 text-base font-bold">minutes*</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-[#1079BF]">
                  <span className="text-xs font-extrabold">MR D</span>
                </div>
              </div>
            </div>
          </div>

          {/* Need Help */}
          <div className="flex items-center justify-center gap-2 border-t border-[#efefef] py-4 text-[#1079BF]">
            <MessageSquare className="h-4 w-4" />
            <a href="#" className="text-[14px] font-semibold">Need Help?</a>
          </div>

          {/* Download apps */}
          <div className="px-4 pb-2 pt-4 text-center">
            <h3 className="text-[15px] font-semibold">Download Our Apps</h3>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/512px-Download_on_the_App_Store_Badge.svg.png"
                alt="App Store"
                className="h-10 w-auto"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/512px-Google_Play_Store_badge_EN.svg.png"
                alt="Google Play"
                className="h-10 w-auto"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Huawei_AppGallery_white_badge_EN.png"
                alt="AppGallery"
                className="h-10 w-auto"
              />
            </div>
          </div>

          {/* Social */}
          <div className="px-4 py-5 text-center">
            <h3 className="text-[15px] font-semibold">Follow Us</h3>
            <div className="mt-3 flex items-center justify-center gap-4">
              <a href="#" className="grid h-9 w-9 place-items-center rounded-full border border-[#e5e7eb] bg-white text-[#111]"><Facebook className="h-4 w-4" /></a>
              <a href="#" className="grid h-9 w-9 place-items-center rounded-full border border-[#e5e7eb] bg-white text-[#111]"><Twitter className="h-4 w-4" /></a>
              <a href="#" className="grid h-9 w-9 place-items-center rounded-full border border-[#e5e7eb] bg-white text-[#111]"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>

          {/* Payments strip */}
          <div className="mt-2 bg-[#1079BF] px-4 py-6 text-center text-white">
            <div className="mx-auto flex max-w-md flex-wrap items-center justify-center gap-x-6 gap-y-4 opacity-95">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo_2014.svg" alt="Visa" className="h-5 w-auto brightness-0 invert" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-7 w-auto brightness-0 invert" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo_(2018).svg" alt="AmEx" className="h-5 w-auto brightness-0 invert" />
              <span className="text-xs font-semibold opacity-90">PayFast</span>
              <span className="text-xs font-semibold opacity-90">Ozow</span>
              <span className="text-xs font-semibold opacity-90">eBucks</span>
            </div>
            <p className="mt-5 text-[12px] opacity-90">© Takealot Online (Pty) Ltd.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
