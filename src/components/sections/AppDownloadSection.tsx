'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Smartphone, Star, Download } from 'lucide-react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function AppDownloadSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });

        tl.fromTo(contentRef.current,
            { opacity: 0, x: -50 },
            { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }
        )
            .fromTo(imageRef.current,
                { opacity: 0, x: 50 },
                { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
                "-=0.5"
            );

    }, []);

    return (
        <section ref={sectionRef} className="py-20 bg-linear-to-r from-blue-600 via-purple-600 to-blue-700 text-white overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#ffffff_1px,transparent_1px)] bg-size-[50px_50px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div ref={contentRef}>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Get Jobs on the Go with{' '}
                            <span className="text-yellow-300">Apna App</span>
                        </h2>

                        <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                            Apply to jobs instantly, get real-time notifications, and chat with employers directly.
                            Available on iOS and Android.
                        </p>

                        {/* Features */}
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center space-x-3">
                                <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                                    <svg className="w-4 h-4 text-green-800" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <span className="text-lg">One-click apply to thousands of jobs</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                                    <svg className="w-4 h-4 text-green-800" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <span className="text-lg">Real-time job alerts and notifications</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                                    <svg className="w-4 h-4 text-green-800" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <span className="text-lg">Direct chat with employers</span>
                            </div>
                        </div>

                        {/* App Store Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <Button className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl flex items-center space-x-3">
                                <div className="text-2xl">📱</div>
                                <div className="text-left">
                                    <div className="text-xs">Download on the</div>
                                    <div className="text-sm font-semibold">App Store</div>
                                </div>
                            </Button>
                            <Button className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl flex items-center space-x-3">
                                <div className="text-2xl">🤖</div>
                                <div className="text-left">
                                    <div className="text-xs">Get it on</div>
                                    <div className="text-sm font-semibold">Google Play</div>
                                </div>
                            </Button>
                        </div>

                        {/* App Stats */}
                        <div className="flex items-center space-x-6 text-sm">
                            <div className="flex items-center space-x-1">
                                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                                <span className="font-semibold">4.8</span>
                                <span className="text-blue-200">App Rating</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Download className="h-5 w-5 text-green-400" />
                                <span className="font-semibold">5M+</span>
                                <span className="text-blue-200">Downloads</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - App Preview */}
                    <div ref={imageRef} className="relative">
                        <div className="relative w-full max-w-md mx-auto">
                            {/* Phone Frame */}
                            <div className="relative w-64 h-125 mx-auto">
                                <div className="absolute inset-0 bg-gray-900 rounded-[3rem] shadow-2xl">
                                    <div className="absolute inset-2 bg-black rounded-[2.5rem] overflow-hidden">
                                        {/* Screen Content */}
                                        <div className="relative w-full h-full bg-linear-to-b from-blue-500 to-purple-600 p-6">
                                            <div className="text-center text-white mb-6">
                                                <div className="w-16 h-16 bg-white rounded-2xl mx-auto mb-3 flex items-center justify-center">
                                                    <span className="text-2xl font-bold text-blue-600">A</span>
                                                </div>
                                                <h3 className="text-lg font-semibold">Find Your Dream Job</h3>
                                            </div>

                                            {/* Mock Job Cards */}
                                            <div className="space-y-3">
                                                <div className="bg-white rounded-lg p-3">
                                                    <div className="text-sm font-semibold text-gray-900">Delivery Executive</div>
                                                    <div className="text-xs text-gray-600">Zomato • Delhi</div>
                                                </div>
                                                <div className="bg-white rounded-lg p-3">
                                                    <div className="text-sm font-semibold text-gray-900">Sales Executive</div>
                                                    <div className="text-xs text-gray-600">HDFC Bank • Mumbai</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg p-3 animate-pulse">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                        <span className="text-green-600 text-sm">✓</span>
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-gray-900">Job Alert</div>
                                        <div className="text-xs text-gray-500">New match!</div>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-3 animate-pulse delay-1000">
                                <div className="text-xs font-semibold text-gray-900">5M+ Downloads</div>
                                <div className="flex items-center space-x-1">
                                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                    <span className="text-xs text-gray-600">4.8 Rating</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}