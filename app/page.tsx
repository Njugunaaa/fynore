"use client";

import { useState, useEffect, useRef } from "react";
// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { ChevronRight, Plus, Minus } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// Add this after your imports
function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration]);

  return count;
} 

// Crypto data
const cryptoData = [
  { symbol: "BTC", name: "BTC", pair: "USDT", price: "68976.09", change: "+7.28%", icon: "https://s3.ap-southeast-1.amazonaws.com/tradingonline/BTC.png" },
  { symbol: "ETH", name: "ETH", pair: "USDT", price: "2067.76", change: "+11.61%", icon: "https://s3.ap-southeast-1.amazonaws.com/tradingonline/ETH.png" },
  { symbol: "LTC", name: "LTC", pair: "USDT", price: "58.15", change: "+12.5%", icon: "https://s3.ap-southeast-1.amazonaws.com/tradingonline/LTC.png" },
  { symbol: "BCH", name: "BCH", pair: "USDT", price: "514.9", change: "+7.61%", icon: "https://s3.ap-southeast-1.amazonaws.com/tradingonline/BCH.png" },
  { symbol: "TRX", name: "TRX", pair: "USDT", price: "0.2852", change: "+1.06%", icon: "https://s3.ap-southeast-1.amazonaws.com/tradingonline/TRX.png" },
];

const announcements = [
  { title: "📢Official Announcement | Fynor Unboxing Challenge Blind Box Challenge Officially Launched", date: "2026-02-15 21:34" },
  { title: "Fynor Invite Friends to Recharge and Earn Rebates Announcement (Enjoy 5% Rebate for Inviting)", date: "2026-01-24 18:59" },
  { title: "Fynor Direct Referral Member Recharge Lottery Event Announcement", date: "2026-01-21 19:11" },
];
const images = [
    "https://s3.ap-southeast-1.amazonaws.com/fynor/gomnec17540677437744.png",
    "https://s3.ap-southeast-1.amazonaws.com/fynor/kyvtzi17540677628283.png",
    "https://s3.ap-southeast-1.amazonaws.com/fynor/omejtf17540677797072.png",
    "https://s3.ap-southeast-1.amazonaws.com/fynor/snpvnm17540677955404.png",
  ];
  

const features = [
  { title: "Spot Trading", desc: "Provides more than 200 spot trading pairs", icon: "swap" },
  { title: "Contract trading", desc: "Provide loan transactions to amplify players' profits", icon: "contract" },
  { title: "Register and download", desc: (<>
      FYNOR has a security team composed of the world's<br />
      top experts to provide bank-grade secure storage and<br />
      protection of your assets.
    </>), icon: "security" },
  { title: "Buy and sell", desc: (
  <>
    Through the FYNOR platform, use legal currency to<br />
    purchase digital assets, or sell digital assets into legal<br />
    currency.
  </>
), icon: "trade" },
  { title: "Account security", desc: (
  <>
    Personalized access mechanism, restricting access to<br /> personal account devices and addresses,
    ensuring<br /> user login security.
  </>
), icon: "shield" },
  { title: "User Center", desc: (
  <>
    The basic introduction and advantages of FYNOR<br />
    products can be viewed in the user center.
  </>), icon: "user" },
];

const faqs = [
  { question: "How to buy digital currency?", answer: "To purchase digital assets through the FYNOR platform, first convert fiat currency into USDT and then purchase the corresponding digital currency. The FYNOR trading area includes three major transactions: quick area C2C trading (self-selected area) and bulk trading." },
  { question: "How to complete personal identity authentication?", answer: "Before conducting transactions, three personal information settings are required: KYC verification, binding mobile phone number and email address to complete identity verification." },
  { question: "How to reset password?", answer: "If you forget your password or make a login error during the transaction, you can reset your account password by binding your mobile phone number and email." },
  { question: "How to download FYNOR?", answer: "Open the FYNOR official website, click the download icon, and scan the QR code that appears with your mobile phone. It supports download methods such as web, Apple Store, Google Store, and APK." },
];


export default function Home() {
  const [activeTab, setActiveTab] = useState("hot");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const countries = useCountUp(90, 1800);
  const investors = useCountUp(300000, 2200);
  const coins = useCountUp(50, 1500);

  const FeatureIcon = ({ type }: { type: string }) => {
    switch (type) {
      case "swap":
        return (
          <div className="flex items-center justify-center">
  <img
    src="https://www.fynor.com/home/static/img/7e15d7fdf8aacbbe071853d69d9198f1.png"
    alt="icon"
    className="w-24 h-24 object-contain mx-auto"
  />
</div>
        );
      case "contract":
        return (
          <div className="flex items-center justify-center">
  <img
    src="https://www.fynor.com/home/static/img/54203c924c0c07b76ac1809b582f4176.png"
    alt="icon"
    className="w-24 h-24 object-contain mx-auto"
  />
</div>
        );
      case "security":
        return (
          <div className="flex items-center justify-center">
  <img
    src="https://www.fynor.com/home/static/img/4b009af9fb5a0c56e1513f085fbfa9b3.png"
    alt="icon"
    className="w-24 h-24 object-contain mx-auto"
  />
</div>
        );
      case "trade":
        return (
          <div className="flex items-center justify-center">
  <img
    src="https://www.fynor.com/home/static/img/92eb7354280fc28ab4d62687e477cbb2.png"
    alt="icon"
    className="w-24 h-24 object-contain mx-auto"
  />
</div>
        );
      case "shield":
        return (
          <div className="flex items-center justify-center">
  <img
    src="https://www.fynor.com/home/static/img/4240df2edadfb057bf1415cde413e685.png"
    alt="icon"
    className="w-24 h-24 object-contain mx-auto"
  />
</div>
        );
      case "user":
        return (
          <div className="flex items-center justify-center">
  <img
    src="https://www.fynor.com/home/static/img/d666d4e4e5f90832a91939183471595b.png"
    alt="icon"
    className="w-24 h-24 object-contain mx-auto"
  />
</div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#050506]">
      {/* <Header /> */}

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Hero Text */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-2">
                  <span className="text-gold-gradient ">The Most</span>
                </h1>
                <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                  <span className="text-gold-gradient ">Trustworthy</span>
                </h1>
                <h2 className="text-3xl lg:text-4xl font-bold text-white">
                  Blockchain digital
                </h2>
                <h2 className="text-3xl lg:text-4xl font-bold text-white">
                  asset
                </h2>
                <h2 className="text-3xl lg:text-4xl font-bold text-white">
                  FYNOR
                </h2>
              </div>

              {/* Sign Up Form */}
              <div className="flex gap-3 max-w-md">
                <input
                  type="text"
                  placeholder="Email/Phone"
                  className="input-dark flex-1"
                />
                <Link href="/register" className="btn-gold whitespace-nowrap">
                  Sign Up
                </Link>
              </div>

              {/* Download App */}
              <div>
                <p className="text-sm text-text-secondary mb-3">Download App</p>
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <img
    src="/qr.png"
    alt="Phone"
    className="w-72 sm:w-80 md:w-96 object-contain"
  />
                </div>
              </div>
            </div>

            {/* Right - Crypto Table */}
            <div className="bg-background-secondary rounded-2xl p-6">
              {/* Tabs */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex gap-6">
                  <button
                    type="button"
                    onClick={() => setActiveTab("hot")}
                    className={`text-sm font-medium transition-colors ${activeTab === "hot" ? "text-accent-gold" : "text-text-secondary hover:text-white"}`}
                  >
                    Hot List
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("market")}
                    className={`text-sm font-medium transition-colors ${activeTab === "market" ? "text-accent-gold" : "text-text-secondary hover:text-white"}`}
                  >
                    Market value
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("gainers")}
                    className={`text-sm font-medium transition-colors ${activeTab === "gainers" ? "text-accent-gold" : "text-text-secondary hover:text-white"}`}
                  >
                    Top Gainers
                  </button>
                </div>
                <Link href="#market" className="text-sm text-accent-gold hover:text-accent-gold-light flex items-center gap-1">
                  View more
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Crypto List */}
              <div className="space-y-4">
                {cryptoData.map((crypto) => (
                  <div key={crypto.symbol} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                      <img src={crypto.icon} alt={crypto.symbol} className="w-8 h-8 rounded-full" />
                      <div>
                        <span className="font-medium text-white">{crypto.name}</span>
                        <span className="text-text-muted text-sm"> /{crypto.pair}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-white">{crypto.price}</div>
                    </div>
                    <div className="text-green-500 font-medium">{crypto.change}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {/* Stats Section */}
<section className="py-12">
  <div className="max-w-7xl mx-auto px-4 lg:px-8">
    <div className="grid grid-cols-3 gap-8">
      <div>
        <div className="text-3xl lg:text-4xl font-bold text-accent-gold">{countries}+</div>
        <div className="text-text-secondary mt-1">Countries Covered</div>
      </div>
      <div>
        <div className="text-3xl lg:text-4xl font-bold text-accent-gold">{investors.toLocaleString()}+</div>
        <div className="text-text-secondary mt-1">Global Investors</div>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <div className="text-3xl lg:text-4xl font-bold text-accent-gold">{coins}+</div>
          <div className="text-text-secondary mt-1">Coins</div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Announcements Section */}
      <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-gold-gradient mb-8">Announcements</h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Announcement List */}
          <div className="bg-background-secondary rounded-xl p-6 space-y-4">
            {announcements.map((item, idx) => (
              <div key={item.title + String(idx)} className="py-3 border-b border-border-dark last:border-0">
                <h4 className="text-white hover:text-blue-400 transition-colors cursor-pointer line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-sm text-text-muted mt-1">{item.date}</p>
              </div>
            ))}
            <Link href="#" className="text-accent-gold text-sm  flex items-center gap-1 pt-2">
              View more
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Promo Carousel */}
           <div className="carousel-wrapper">
      {/* Pagination above the carousel */}
      <div className="custom-pagination"></div>

      <Swiper
        modules={[Pagination]}
        slidesPerView={2}
        spaceBetween={8}
        pagination={{
          el: ".custom-pagination",
          clickable: true,
          renderBullet: (index, className) => {
            return `
              <span class="${className} custom-line">
                <span class="line-fill"></span>
              </span>
            `;
          },
        }}
        className="custom-swiper"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <div
              className="slide-image"
              style={{ backgroundImage: `url(${img})` }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .carousel-wrapper {
          position: relative;
          width: 642px;
          padding-top: 40px; /* spacing above the carousel for pagination */
        }

        .custom-swiper {
          width: 642px;
          height: 153px;
        }

        .slide-image {
          height: 153px;
          background-size: contain;
          background-repeat: no-repeat;
          background-position: center;
          border-radius: 10px;
          border: 1px solid #e8e8e8;
          background-color: #f2f2f2;
        }

        .custom-pagination {
          position: absolute;
          top: -24px; /* adjust this to move it nicely above */
          left: 0;
          display: flex;
          gap: 18px;
          z-index: 20;
        }

        .custom-line {
          position: relative;
          width: 104px;
          height: 2px;
          background: #666;
          overflow: hidden;
          cursor: pointer;
        }

        .line-fill {
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 0%;
          background: gold;
          transition: width 0.6s ease;
        }

        .swiper-pagination-bullet-active .line-fill {
          width: 100%;
        }
      `}</style>
    </div>
        </div>
      </div>
    </section>

      {/* Trade Anytime Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Phone Mockup */}
            <div className="min-h-screen bg-black flex items-center justify-center">
  <img
    src="/phone.png"
    alt="Phone"
    className="w-72 sm:w-80 md:w-96 object-contain"
  />
</div>

            {/* Text Content */}
            <div className="-mt-30">
              <h2 className="text-3xl lg:text-4xl font-bold text-gold-gradient mb-4">
                Trade anytime, anywhere!
              </h2>
              <p className="text-text-secondary mb-8 text-gray-400">
                Download the app, and all transactions are at your fingertips
              </p>
              <div className="flex items-center gap-28">
                <button type="button" className="flex items-center gap-2 hover:bg-background-card px-4 py-3 rounded-lg transition-colors">
                  <img src="https://ext.same-assets.com/3195249120/1117821918.png" alt="Android" className="w-6 h-6" />
                  <span className="text-white">Android APK</span>
                </button>

                <div className="w-45 h-45 bg-white rounded-lg p-2">
  <img
    src="/qr.png"
    alt="QR Code"
    className="w-full h-full object-contain"
  />
</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Description Section */}
      <section className="py-16">
  <div className="max-w-7xl mx-auto px-4 lg:px-8">
    {/* Header */}
    <div className="text-center">
        <h2 className="text-3xl lg:text-5xl font-bold text-gold-gradient mb-2">
          Product description
        </h2>
        <p className="text-text-secondary text-lg text-gray-400">
          Start your cryptocurrency journey with FYNOR
        </p>
      </div>
    <div className="flex items-center mb-12">
      
      <div className="w-1/3 flex justify-end">
        {/* Optional large icon on the side */}
        {/* <FeatureIcon type="main" className="w-32 h-32 object-contain" /> */}
      </div>
    </div>

    {/* Feature grid */}
    <div className="flex flex-wrap justify-center gap-8 product-list">
      {features.map((feature) => (
        <div
          key={feature.title}
          className="product-item bg-black-secondary rounded-xl p-[30px] border border-border-dark transition-all cursor-pointer flex flex-col justify-between relative hover:z-20 "
          style={{
            width: "565px",
            height: "195px",
            boxShadow: "0 0 60px 20px rgba(173,216,230,0.05)", // distant ambient glow
            transition: "all 0.3s ease",
          }}
        >
          {/* Title + description */}
          <div className="flex items-start justify-between mb-4 whitespace-wrap">
            <div className="flex-2/3 pr-4 text-left">
              <h4 className="text-white font-medium mb-2 text-lg">{feature.title}</h4>
              <p className="text-text-secondary text-xs text-gray-400">{feature.desc}</p>
            </div>

            {/* Chevron arrow */}
            <div className="flex-shrink-0 flex items-center justify-center">
              <ChevronRight className="w-5 h-5 text-text-muted text-gray-400 transition-colors " />
            </div>
          </div>

          {/* Icon */}
          <div className="absolute right-6 bottom-[25px] w-19 h-19 flex items-center justify-center">
            <FeatureIcon
              type={feature.icon}
              // className="w-full h-full object-contain"
            />
          </div>

          {/* Hover effect for glow and pop */}
          <style jsx>{`
            .product-item:hover {
              transform: translateY(-8px) scale(1.03);
              box-shadow: 0 0 60px 20px rgba(173,216,230,0.30); /* stronger LED glow on hover */
            }
          `}</style>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* FAQ Section */}
      <section className="py-16 bg-black">
  <div className="w-full px-[2.2cm]">
    <h2 className="text-3xl lg:text-5xl font-bold text-gold-gradient text-center mb-12">
      FAQ
    </h2>

    <div className="space-y-4">
      {faqs.map((faq, idx) => (
  <div key={faq.question} className="border-b border-border-dark">
    <button
      type="button"
      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
      className="w-full flex items-center justify-between py-4 text-left"
    >
      {/* Question text */}
      <span className="text-white font-medium text-lg lg:text-xl">
        {faq.question}
      </span>

      <div className="w-6 h-6 flex items-center justify-center bg-white rounded border border-gray-300">
        {openFaq === idx ? (
          <Minus className="w-4 h-4 text-black" />
        ) : (
          <Plus className="w-4 h-4 text-black" />
        )}
      </div>
    </button>

    {openFaq === idx && (
      <div className="pb-4 text-text-secondary text-base lg:text-lg animate-fade-in-up">
        {faq.answer}
      </div>
    )}
  </div>
))}
    </div>
  </div>
</section>

      {/* CTA Section */}
      <section className="py-16 bg-background-secondary">
        <div className="w-full text-center px-4 lg:px-8 overflow-x-auto">
          <h2 className="text-2xl lg:text-[1.69rem] font-bold text-gold-gradient mb-8 whitespace-nowrap">
            Register for a chance to receive up to 1,000 USDT in trial funds and a mystery bonus.
          </h2>
          <Link href="/register" className="inline-block px-18 py-3 text-md bg-yellow-500 text-white font-semibold rounded-full hover:bg-yellow-400 transition">
            Sign Up
          </Link>
        </div>
      </section>

      {/* <Footer /> */}
    </div>
  );
}
