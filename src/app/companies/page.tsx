'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Search, MapPin, Users, Star, Building } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const companies = [
    {
        id: 1,
        name: "Zomato",
        logo: "https://images.pexels.com/photos/4439444/pexels-photo-4439444.jpeg?auto=compress&cs=tinysrgb&w=120&h=120",
        industry: "Food Delivery",
        location: "Delhi",
        employees: "5000+",
        rating: 4.2,
        openJobs: 45,
        description: "India's largest food delivery platform connecting millions of customers with restaurants."
    },
    {
        id: 2,
        name: "HDFC Bank",
        logo: "https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=120&h=120",
        industry: "Banking",
        location: "Mumbai",
        employees: "10000+",
        rating: 4.5,
        openJobs: 120,
        description: "Leading private sector bank in India offering comprehensive banking services."
    },
    {
        id: 3,
        name: "Airtel",
        logo: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=120&h=120",
        industry: "Telecommunications",
        location: "Bangalore",
        employees: "8000+",
        rating: 4.1,
        openJobs: 85,
        description: "India's second-largest telecom operator providing mobile and digital services."
    },
    {
        id: 4,
        name: "Asian Paints",
        logo: "https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=120&h=120",
        industry: "Manufacturing",
        location: "Pune",
        employees: "3000+",
        rating: 4.3,
        openJobs: 32,
        description: "Asia's largest paint company with a strong presence across multiple countries."
    },
    {
        id: 5,
        name: "Flipkart",
        logo: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=120&h=120",
        industry: "E-commerce",
        location: "Bangalore",
        employees: "15000+",
        rating: 4.0,
        openJobs: 200,
        description: "India's leading e-commerce marketplace offering a wide range of products."
    },
    {
        id: 6,
        name: "Ola",
        logo: "https://images.pexels.com/photos/97075/pexels-photo-97075.jpeg?auto=compress&cs=tinysrgb&w=120&h=120",
        industry: "Transportation",
        location: "Bangalore",
        employees: "2000+",
        rating: 3.9,
        openJobs: 65,
        description: "India's largest mobility platform providing ride-hailing and transportation services."
    }
];

const industries = ["All Industries", "Food Delivery", "Banking", "Telecommunications", "Manufacturing", "E-commerce", "Transportation"];
const locations = ["All Locations", "Delhi", "Mumbai", "Bangalore", "Pune", "Chennai", "Hyderabad"];

export default function CompaniesPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedIndustry, setSelectedIndustry] = useState('');
    const [selectedLocation, setSelectedLocation] = useState('');

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="pt-20">
                {/* Header */}
                <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-center"
                        >
                            <h1 className="text-4xl md:text-5xl font-bold mb-6">
                                Discover Top Companies
                            </h1>
                            <p className="text-xl text-blue-100 mb-8">
                                {"Explore career opportunities at India's leading companies"}
                            </p>



                            {/* Search Bar */}
                            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-2">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                        <Input
                                            placeholder="Company name..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="pl-10 border-0 focus-visible:ring-0"
                                        />
                                    </div>
                                    <div className="relative">
                                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                        <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                                            <SelectTrigger className="pl-10 border-0 focus:ring-0">
                                                <SelectValue placeholder="Industry" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {industries.map((industry) => (
                                                    <SelectItem key={industry} value={industry.toLowerCase()}>
                                                        {industry}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                                            <SelectTrigger className="pl-10 border-0 focus:ring-0">
                                                <SelectValue placeholder="Location" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {locations.map((location) => (
                                                    <SelectItem key={location} value={location.toLowerCase()}>
                                                        {location}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <Button className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                                        Search Companies
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    {/* Results Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                {companies.length} Companies Found
                            </h2>
                            <p className="text-gray-600">
                                Discover your next career opportunity
                            </p>
                        </div>
                        <Select>
                            <SelectTrigger className="w-48">
                                <SelectValue placeholder="Sort by: Featured" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="featured">Featured</SelectItem>
                                <SelectItem value="rating">Highest Rated</SelectItem>
                                <SelectItem value="jobs">Most Jobs</SelectItem>
                                <SelectItem value="employees">Company Size</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Company Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {companies.map((company, index) => (
                            <motion.div
                                key={company.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-white">
                                    <CardContent className="p-6">
                                        <div className="flex items-start space-x-4 mb-4">
                                            <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                                                <Image
                                                    src={company.logo}
                                                    alt={company.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-bold text-xl text-gray-900 mb-1">
                                                    {company.name}
                                                </h3>
                                                <p className="text-gray-600 text-sm mb-2">{company.industry}</p>
                                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                                    <div className="flex items-center">
                                                        <MapPin className="h-4 w-4 mr-1" />
                                                        {company.location}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <Users className="h-4 w-4 mr-1" />
                                                        {company.employees}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                            {company.description}
                                        </p>

                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center space-x-1">
                                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                                <span className="font-semibold text-sm">{company.rating}</span>
                                                <span className="text-gray-500 text-sm">Company Rating</span>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-semibold text-blue-600">{company.openJobs}</div>
                                                <div className="text-xs text-gray-500">Open Jobs</div>
                                            </div>
                                        </div>

                                        <div className="flex space-x-2">
                                            <Button className="flex-1 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                                                View Jobs
                                            </Button>
                                            <Button variant="outline" className="flex-1">
                                                Follow
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-center space-x-2">
                        <Button variant="outline" disabled>
                            Previous
                        </Button>
                        {[1, 2, 3, 4, 5].map((page) => (
                            <Button
                                key={page}
                                variant={page === 1 ? "default" : "outline"}
                                size="sm"
                            >
                                {page}
                            </Button>
                        ))}
                        <Button variant="outline">
                            Next
                        </Button>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}