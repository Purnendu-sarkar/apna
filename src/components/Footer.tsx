import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    const jobCategories = [
        'Delivery Jobs', 'Driver Jobs', 'Sales Jobs', 'Cook Jobs',
        'Customer Care Jobs', 'Field Sales Jobs', 'Telecaller Jobs', 'Back Office Jobs'
    ];

    const cities = [
        'Jobs in Delhi', 'Jobs in Mumbai', 'Jobs in Bangalore', 'Jobs in Chennai',
        'Jobs in Hyderabad', 'Jobs in Pune', 'Jobs in Kolkata', 'Jobs in Ahmedabad'
    ];

    const company = [
        'About Us', 'Careers', 'Press', 'Blog',
        'Privacy Policy', 'Terms of Service', 'Contact Us', 'Help Center'
    ];

    return (
        <footer className="bg-gray-900 text-white">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center space-x-2 mb-6">
                            <div className="w-8 h-8 bg-linear-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">A</span>
                            </div>
                            <span className="text-2xl font-bold">apna</span>
                        </div>
                        <p className="text-gray-300 mb-6">
                            India's largest jobs and professional networking platform for job seekers across the country.
                        </p>
                        <div className="space-y-2 text-gray-300">
                            <div className="flex items-center space-x-2">
                                <Mail className="h-4 w-4" />
                                <span>support@apna.co</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Phone className="h-4 w-4" />
                                <span>+91-9876543210</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <MapPin className="h-4 w-4" />
                                <span>Delhi, India</span>
                            </div>
                        </div>
                    </div>

                    {/* Job Categories */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Job Categories</h3>
                        <ul className="space-y-3">
                            {jobCategories.map((category) => (
                                <li key={category}>
                                    <Link href="/jobs" className="text-gray-300 hover:text-white transition-colors">
                                        {category}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Cities */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Jobs by Cities</h3>
                        <ul className="space-y-3">
                            {cities.map((city) => (
                                <li key={city}>
                                    <Link href="/jobs" className="text-gray-300 hover:text-white transition-colors">
                                        {city}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Company</h3>
                        <ul className="space-y-3 mb-6">
                            {company.map((item) => (
                                <li key={item}>
                                    <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Social Links */}
                        <div className="flex space-x-4">
                            <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                                <Youtube className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* App Download Section */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="mb-4 md:mb-0">
                            <h4 className="text-lg font-semibold mb-2">Download Apna App</h4>
                            <p className="text-gray-300">Get job alerts and apply on the go</p>
                        </div>
                        <div className="flex space-x-4">
                            <Link href="#" className="block">
                                <div className="flex items-center space-x-2 bg-black rounded-lg px-4 py-2 hover:bg-gray-800 transition-colors">
                                    <div className="text-2xl">📱</div>
                                    <div>
                                        <div className="text-xs text-gray-300">Download on the</div>
                                        <div className="text-sm font-semibold">App Store</div>
                                    </div>
                                </div>
                            </Link>
                            <Link href="#" className="block">
                                <div className="flex items-center space-x-2 bg-black rounded-lg px-4 py-2 hover:bg-gray-800 transition-colors">
                                    <div className="text-2xl">🤖</div>
                                    <div>
                                        <div className="text-xs text-gray-300">Get it on</div>
                                        <div className="text-sm font-semibold">Google Play</div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-800 bg-gray-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <p className="text-gray-400 text-sm">
                            © 2024 Apna. All rights reserved.
                        </p>
                        <div className="flex space-x-6 mt-4 md:mt-0">
                            <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Terms of Service
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Cookie Policy
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}