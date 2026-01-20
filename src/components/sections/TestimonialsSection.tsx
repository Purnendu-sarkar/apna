/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import Image from 'next/image';
import { testimonials } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });

        tl.fromTo(titleRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
        )
            .fromTo(subtitleRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
                "-=0.4"
            );

    }, []);

    return (
        <section ref={sectionRef} className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 ref={titleRef} className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Success Stories
                    </h2>
                    <p ref={subtitleRef} className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Hear from job seekers who found their dream careers through our platform.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card
                            key={testimonial.id}
                            className="border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                            <CardContent className="p-8">
                                {/* Stars */}
                                <div className="flex space-x-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>

                                {/* Content */}
                                <p className="text-gray-700 mb-6 leading-relaxed">
                                    {"\""}{testimonial.content}{"\""}
                                </p>

                                {/* Author */}
                                <div className="flex items-center space-x-4">
                                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                                        <Image
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-900">{testimonial.name}</div>
                                        <div className="text-sm text-gray-600">
                                            {testimonial.role} at {testimonial.company}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Additional Stats */}
                <div className="mt-16 text-center">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
                            <div className="text-gray-600">Success Rate</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-green-600 mb-2">24hrs</div>
                            <div className="text-gray-600">Average Hiring Time</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-purple-600 mb-2">500K+</div>
                            <div className="text-gray-600">Happy Job Seekers</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}