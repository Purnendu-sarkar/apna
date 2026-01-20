'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JobCard from '@/components/JobCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Filter, MapPin, Briefcase, } from 'lucide-react';
import { motion } from 'framer-motion';
import { featuredJobs, cities, jobTypes, salaryRanges } from '@/lib/data';

export default function JobsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedLocation, setSelectedLocation] = useState('');
    const [selectedJobType, setSelectedJobType] = useState('');
    const [showFilters, setShowFilters] = useState(false);

    const allJobs = [...featuredJobs, ...featuredJobs, ...featuredJobs]; // Simulate more jobs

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
                                Find Your Perfect Job
                            </h1>
                            <p className="text-xl text-blue-100 mb-8">
                                Browse through thousands of opportunities from top companies
                            </p>

                            {/* Search Bar */}
                            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-2">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                        <Input
                                            placeholder="Job title, keywords..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="pl-10 border-0 focus-visible:ring-0"
                                        />
                                    </div>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                                            <SelectTrigger className="pl-10 border-0 focus:ring-0">
                                                <SelectValue placeholder="Location" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {cities.map((city) => (
                                                    <SelectItem key={city} value={city.toLowerCase()}>
                                                        {city}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="relative">
                                        <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                        <Select value={selectedJobType} onValueChange={setSelectedJobType}>
                                            <SelectTrigger className="pl-10 border-0 focus:ring-0">
                                                <SelectValue placeholder="Job Type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {jobTypes.map((type) => (
                                                    <SelectItem key={type} value={type.toLowerCase()}>
                                                        {type}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <Button className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                                        Search Jobs
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Filters Sidebar */}
                        <div className="lg:col-span-1">
                            <Card className="sticky top-24">
                                <CardHeader className="flex flex-row items-center justify-between">
                                    <CardTitle className="flex items-center">
                                        <Filter className="h-5 w-5 mr-2" />
                                        Filters
                                    </CardTitle>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="lg:hidden"
                                        onClick={() => setShowFilters(!showFilters)}
                                    >
                                        {showFilters ? 'Hide' : 'Show'}
                                    </Button>
                                </CardHeader>
                                <CardContent className={`${showFilters ? 'block' : 'hidden'} lg:block space-y-6`}>
                                    {/* Job Type Filter */}
                                    <div>
                                        <h4 className="font-semibold mb-3">Job Type</h4>
                                        <div className="space-y-2">
                                            {jobTypes.map((type) => (
                                                <div key={type} className="flex items-center space-x-2">
                                                    <Checkbox id={type} />
                                                    <label htmlFor={type} className="text-sm text-gray-700">
                                                        {type}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Salary Range Filter */}
                                    <div>
                                        <h4 className="font-semibold mb-3">Salary Range</h4>
                                        <div className="space-y-2">
                                            {salaryRanges.map((range) => (
                                                <div key={range} className="flex items-center space-x-2">
                                                    <Checkbox id={range} />
                                                    <label htmlFor={range} className="text-sm text-gray-700">
                                                        {range}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Location Filter */}
                                    <div>
                                        <h4 className="font-semibold mb-3">Location</h4>
                                        <div className="space-y-2 max-h-48 overflow-y-auto">
                                            {cities.map((city) => (
                                                <div key={city} className="flex items-center space-x-2">
                                                    <Checkbox id={city} />
                                                    <label htmlFor={city} className="text-sm text-gray-700">
                                                        {city}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <Button variant="outline" className="w-full">
                                        Clear All Filters
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Job Listings */}
                        <div className="lg:col-span-3">
                            {/* Results Header */}
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        {allJobs.length} Jobs Found
                                    </h2>
                                    <p className="text-gray-600">
                                        Showing results for {"\""}{searchQuery || 'all jobs'}{"\""}
                                    </p>


                                </div>
                                <Select>
                                    <SelectTrigger className="w-48">
                                        <SelectValue placeholder="Sort by: Relevance" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="relevance">Relevance</SelectItem>
                                        <SelectItem value="date">Date Posted</SelectItem>
                                        <SelectItem value="salary-high">Salary: High to Low</SelectItem>
                                        <SelectItem value="salary-low">Salary: Low to High</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Job Cards Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                                {allJobs.map((job, index) => (
                                    <JobCard key={`${job.id}-${index}`} job={job} index={index} />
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
                </div>
            </div>

            <Footer />
        </div>
    );
}