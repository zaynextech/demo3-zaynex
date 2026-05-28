import React from "react";

import {
  Radio,
  ArrowRight,
  Play,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaSpotify,
} from "react-icons/fa";

import { AudioPlayerCard } from "./AudioPlayerCard";

export const HeroSection: React.FC = () => {

  const socialLinks = [
    {
      name: "Instagram",
      icon: FaInstagram,
      link: "https://instagram.com/",
    },
    {
      name: "Spotify",
      icon: FaSpotify,
      link: "https://spotify.com/",
    },
    {
      name: "Facebook",
      icon: FaFacebookF,
      link: "https://facebook.com/",
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      link: "https://youtube.com/",
    },
  ];

  return (
<section className="relative overflow-hidden bg-[#f8f5f1] px-6 md:px-12 lg:px-20 pt-10 pb-24">

  {/* Watermark Background */}
  <div className="absolute inset-0 z-0 overflow-hidden">

    <img
      src="/watermark.jpg"
      alt="Watermark"
      className="
        w-full
        h-full
        object-cover
        object-center
        scale-125
        pointer-events-none
        select-none
      "
    />

    {/* Soft Overlay */}
    <div className="absolute inset-0 bg-[#f8f5f1]/80" />

  </div>

      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">

        <div className="absolute top-20 left-20 w-72 h-72 bg-orange-100 blur-3xl rounded-full opacity-50" />

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-neutral-200 blur-3xl rounded-full opacity-40" />

      </div>

      {/* Main Grid */}
      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div className="max-w-xl">

          {/* Handwritten */}
          <p
            className="text-3xl text-orange-500 mb-3"
            style={{ fontFamily: "Caveat" }}
          >
            weekly creative podcast
          </p>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight text-neutral-950">

            Stories that
            <br />

            <span className="italic font-light">
              inspire minds.
            </span>

          </h1>

          {/* Description */}
          <p className="mt-7 text-lg leading-relaxed text-black">

            Discover conversations with creators, entrepreneurs,
            artists, and innovators shaping the future through
            authentic storytelling and modern culture.

          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">

            <button
              className="
                group
                flex items-center gap-3
                bg-black text-white
                px-7 py-4
                rounded-full
                text-sm font-semibold
                hover:-translate-y-1
                hover:shadow-2xl
                transition-all duration-300
              "
            >

              <Play
                size={18}
                className="group-hover:scale-110 transition-transform"
              />

              Start Listening

            </button>

            <button
              className="
                flex items-center gap-2
                border border-neutral-300
                bg-white/70 backdrop-blur-xl
                px-7 py-4
                rounded-full
                text-sm font-medium
                hover:bg-white
                hover:-translate-y-1
                transition-all duration-300
              "
            >

              Explore Episodes

              <ArrowRight size={16} />

            </button>

          </div>

          {/* Social */}
          <div className="mt-14 flex items-center gap-5">

            <span className="text-xs uppercase tracking-[0.3em] text-black font-bold">
              Follow
            </span>

            <div className="flex items-center gap-3">

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group
                      flex items-center justify-center
                      w-11 h-11
                      rounded-full
                      bg-white
                      border border-neutral-200
                      text-neutral-500
                      hover:text-black
                      hover:border-black
                      hover:-translate-y-1
                      hover:shadow-xl
                      transition-all duration-300
                    "
                  >
                    <Icon
                      size={16}
                      className="group-hover:scale-110 transition-transform"
                    />
                  </a>
                );
              })}

            </div>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center lg:justify-end">

          {/* Main Image */}
          <div className="relative">

            <div
              className="
                relative
                w-[320px]
                sm:w-105
                lg:w-120
                h-125
                rounded-[40px]
                overflow-hidden
                shadow-[0_40px_120px_rgba(0,0,0,0.18)]
                rotate-2
              "
            >

              <img
                src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop"
                alt="Podcast Host"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

            </div>

            {/* Floating Card */}
            <div
              className="
                absolute
                -left-10
                bottom-10
                bg-white/80
                backdrop-blur-xl
                border border-white/40
                shadow-2xl
                rounded-3xl
                px-6 py-5
                w-64
              "
            >

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white">
                  <Radio size={18} />
                </div>

                <div>

                  <p className="text-xs uppercase tracking-widest text-neutral-400">
                    Live Now
                  </p>

                  <h4 className="font-semibold text-neutral-900">
                    Creative Minds
                  </h4>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Audio Player */}
      <div className="relative z-20 mt-24 max-w-5xl mx-auto">
        <AudioPlayerCard />
      </div>

    </section>
  );
};