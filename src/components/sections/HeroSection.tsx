'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MapPin, CirclePlay as PlayCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
    const heroRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const searchRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline();

        // Hero animations
        tl.fromTo(titleRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
        )
            .fromTo(subtitleRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
                "-=0.5"
            )
            .fromTo(searchRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
                "-=0.3"
            )
            .fromTo(statsRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
                "-=0.2"
            )
            .fromTo(imageRef.current,
                { opacity: 0, x: 50, scale: 0.8 },
                { opacity: 1, x: 0, scale: 1, duration: 1, ease: "power3.out" },
                "-=0.8"
            );

    }, []);

    return (
        <section ref={heroRef} className="relative bg-linear-to-br from-blue-50 via-white to-purple-50 pt-20 pb-16 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#3B82F6_1px,transparent_1px)] bg-size-[50px_50px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="z-10">
                        <h1
                            ref={titleRef}
                            className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6"
                        >
                            Find Your{' '}
                            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Dream Job
                            </span>{' '}
                            Today
                        </h1>

                        <p
                            ref={subtitleRef}
                            className="text-xl text-gray-600 mb-8 leading-relaxed"
                        >
                            Join millions of job seekers and find opportunities that match your skills.
                            {"Get hired in 24 hours with India's largest job platform."}
                        </p>

                        {/* Search Bar */}
                        <div ref={searchRef} className="mb-8">
                            <div className="bg-white rounded-2xl shadow-lg p-2 border">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                        <Input
                                            placeholder="Job title or keyword"
                                            className="pl-10 border-0 focus-visible:ring-0"
                                        />
                                    </div>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                        <Input
                                            placeholder="Location"
                                            className="pl-10 border-0 focus-visible:ring-0"
                                        />
                                    </div>
                                    <Button className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg py-3">
                                        Search Jobs
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <Link href="/jobs">
                                <Button size="lg" className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8">
                                    Browse Jobs
                                </Button>
                            </Link>
                            <Button variant="outline" size="lg" className="text-lg px-8 border-gray-300">
                                <PlayCircle className="mr-2 h-5 w-5" />
                                How It Works
                            </Button>
                        </div>

                        {/* Stats */}
                        <div ref={statsRef} className="grid grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-1">1M+</div>
                                <div className="text-gray-600">Active Jobs</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-purple-600 mb-1">5M+</div>
                                <div className="text-gray-600">Users</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600 mb-1">50K+</div>
                                <div className="text-gray-600">Companies</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Image */}
                    <div ref={imageRef} className="relative z-10">
                        <div className="relative">
                            {/* Main Image */}
                            <div className="relative w-full h-96 lg:h-125 rounded-3xl overflow-hidden shadow-2xl">
                                <Image
                                    src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                                    alt="Job seekers"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>

                            {/* Floating Cards */}
                            <div className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg p-4 border">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                        <span className="text-green-600">✓</span>
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">Job Applied</div>
                                        <div className="text-xs text-gray-500">Just now</div>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 border">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <span className="text-blue-600">👔</span>
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">New Opportunity</div>
                                        <div className="text-xs text-gray-500">2 min ago</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <div className="animate-bounce">
                    <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
