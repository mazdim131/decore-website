"use client";

import React, { useState } from "react";
import { ArrowRight, Globe } from "lucide-react";
import footerImg from "../assets/assetAbout/footerImg.jpg";

export default function Footer() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail("");
    };

    return (
        <footer className="bg-[#050505] text-white pt-16 pb-8 px-6 md:px-12 lg:px-20 font-sans border-t border-white/10">
            <div className="max-w-7xl mx-auto">
                {/* BAGIAN ATAS: 3 Kolom Navigasi + Deskripsi Brand & Sosial Media */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
                    {/* Kolom 1: Layanan */}
                    <div className="lg:col-span-2 space-y-4">
                        <h4 className="font-serif text-lg text-white tracking-wide">
                            Layanan
                        </h4>
                        <ul className="space-y-3 text-sm text-neutral-400">
                            <li>
                                <a href="#dekorasi" className="hover:text-white transition-colors">
                                    Indoor & Outdoor Decor
                                </a>
                            </li>
                            <li>
                                <a href="#planner" className="hover:text-white transition-colors">
                                    Wedding Planner
                                </a>
                            </li>
                            <li>
                                <a href="#vendor" className="hover:text-white transition-colors">
                                    Partner Vendor
                                </a>
                            </li>
                            <li>
                                <a href="#paket" className="hover:text-white transition-colors">
                                    Paket Pernikahan
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Kolom 2: Tentang Kami */}
                    <div className="lg:col-span-2 space-y-4">
                        <h4 className="font-serif text-lg text-white tracking-wide">
                            Tentang Kami
                        </h4>
                        <ul className="space-y-3 text-sm text-neutral-400">
                            <li>
                                <a href="#tentang" className="hover:text-white transition-colors">
                                    Kisah Kami
                                </a>
                            </li>
                            <li>
                                <a href="#galeri" className="hover:text-white transition-colors">
                                    Portofolio & Galeri
                                </a>
                            </li>
                            <li>
                                <a href="#kolaborasi" className="hover:text-white transition-colors">
                                    Gabung Vendor
                                </a>
                            </li>
                            <li>
                                <a href="#kontak" className="hover:text-white transition-colors">
                                    Hubungi Kami
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Kolom 3: Bantuan Klien */}
                    <div className="lg:col-span-3 space-y-4">
                        <h4 className="font-serif text-lg text-white tracking-wide">
                            Bantuan Klien
                        </h4>
                        <ul className="space-y-3 text-sm text-neutral-400">
                            <li>
                                <a href="#konsultasi" className="hover:text-white transition-colors">
                                    Konsultasi Konsep
                                </a>
                            </li>
                            <li>
                                <a href="#booking" className="hover:text-white transition-colors">
                                    Cek Ketersediaan Tanggal
                                </a>
                            </li>
                            <li>
                                <a href="#faq" className="hover:text-white transition-colors">
                                    Pertanyaan Umum (FAQ)
                                </a>
                            </li>
                            <li>
                                <a href="#syarat" className="hover:text-white transition-colors">
                                    Ketentuan Reservasi
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Kolom 4 (Kanan): Brand & Follow Us */}
                    <div className="lg:col-span-5 lg:pl-12 flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                            <h3 className="text-2xl font-medium tracking-wider uppercase text-white">
                                ZAHRA Dekorasi
                            </h3>
                            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
                                Merancang konsep dan detail dekorasi pernikahan indoor maupun
                                outdoor yang berkesan di area Sukabumi, Bogor, dan sekitarnya.
                            </p>
                        </div>

                        <div className="flex items-center gap-4 pt-2">
                            <span className="text-sm text-neutral-300">Ikuti kami di</span>
                            <div className="flex items-center gap-2.5">
                                {/* Instagram SVG */}
                                <a
                                    href="https://instagram.com/zahraa_dekorasi"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram Zahra Dekorasi"
                                    className="w-8 h-8 rounded bg-white/10 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                                    </svg>
                                </a>

                                {/* WhatsApp SVG */}
                                <a
                                    href="https://desty.page/zahradekorasi"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="WhatsApp Zahra Dekorasi"
                                    className="w-8 h-8 rounded bg-white/10 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                                        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                                    </svg>
                                </a>

                                {/* TikTok SVG */}
                                <a
                                    href="#tiktok"
                                    aria-label="TikTok Zahra Dekorasi"
                                    className="w-8 h-8 rounded bg-white/10 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                                    </svg>
                                </a>

                                {/* Website / Desty Page */}
                                <a
                                    href="https://desty.page/zahradekorasi"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Desty Page Zahra Dekorasi"
                                    className="w-8 h-8 rounded bg-white/10 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
                                >
                                    <Globe className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* BAGIAN TENGAH: Newsletter & Get in touch */}
                <div className="py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                    {/* Form Newsletter */}
                    <div className="space-y-4 w-full flex-1">
                        <h4 className="font-serif text-xl text-white">Lihat Lokasi</h4>
                        <p className="text-sm text-neutral-400 leading-relaxed">
                            Temukan lokasi galeri kami atau jadwalkan pertemuan tatap muka untuk merancang detail pelaminan indoor maupun outdoor bersama tim Zahra Decor.
                        </p>

                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.8267553818487!2d106.77893940000001!3d-6.790924400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69cd3e19e9d041%3A0x25d52f9f814213d9!2sZAHRA%20DEKORASI%20PAKET%20PERNIKAHAAN!5e0!3m2!1sid!2sid!4v1797076790371!5m2!1sid!2sid"
                            className="w-full h-[300px] sm:h-[350px] md:h-[400px] rounded-xl border-0"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Lokasi Zahra Dekorasi"
                        ></iframe>

                        {/* <form
                            onSubmit={handleSubscribe}
                            className="relative flex items-center bg-[#181818] rounded-full p-1.5 pl-5 border border-white/10 focus-within:border-white/30 transition-colors"
                        >
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Alamat email Anda"
                                className="bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none flex-1 pr-3"
                            />
                            <button
                                type="submit"
                                aria-label="Daftar Newsletter"
                                className="w-9 h-9 rounded-full bg-white text-black hover:bg-neutral-200 flex items-center justify-center transition-transform active:scale-95 shrink-0"
                            >
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>
                        {subscribed && (
                            <p className="text-xs text-emerald-400">
                                Terima kasih! Email Anda telah terdaftar.
                            </p>
                        )} */}
                    </div>

                    {/* Get in touch */}
                    {/* <div className="space-y-2 lg:text-right">
                        <p className="text-sm text-neutral-400">Hubungi kami</p>
                        <a
                            href="mailto:hello@zahradecor.id"
                            className="block font-serif text-2xl sm:text-3xl md:text-4xl text-white hover:text-neutral-300 transition-colors tracking-tight"
                        >
                            hello@zahradecor.id
                        </a>
                    </div> */}
                </div>

                {/* BAGIAN BANNER VISUAL BESAR DI BAWAH */}
                <div className="relative w-full h-48 sm:h-64 md:h-72 rounded-2xl overflow-hidden my-4 flex items-center justify-center">
                    <img
                        src={footerImg}
                        alt="Zahra Decor Wedding Setup"
                        className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.42]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
                    <h2 className="relative z-10 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-[0.14em] uppercase text-white/95 select-none text-center px-4">
                        ZAHRA DEKORASI
                    </h2>
                </div>

                {/* BAGIAN PALING BAWAH: Copyright & Policy Links */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
                    <p>
                        2026 © <span className="font-serif text-neutral-300">Zahra Dekorasi</span>. All rights reserved.
                    </p>

                    <div className="flex items-center gap-4">
                        <a href="#privacy" className="hover:text-white transition-colors">
                            <strong>Hubungi Kami:</strong> hello@zahradecor.id
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}