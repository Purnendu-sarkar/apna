'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import JobCard from '@/components/JobCard';
import { Button } from '@/components/ui/button';
import { featuredJobs } from '@/lib/data';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedJobsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                end: 'bottom 20%',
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
                        Featured Jobs
                    </h2>
                    <p ref={subtitleRef} className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Hand-picked opportunities from top companies. Apply now and get hired within 24 hours.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
                    {featuredJobs.map((job, index) => (
                        <JobCard key={job.id} job={job} index={index} />
                    ))}
                </div>

                <div className="text-center">
                    <Link href="/jobs">
                        <Button size="lg" className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8">
                            View All Jobs
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}