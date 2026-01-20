'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, TrendingUp, Users, BookOpen, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    id: 1,
    name: "Technology",
    skills: ["JavaScript", "Python", "React", "Node.js", "SQL", "AWS"],
    color: "bg-blue-100 text-blue-700",
    icon: "💻"
  },
  {
    id: 2,
    name: "Sales & Marketing",
    skills: ["Digital Marketing", "Sales Strategy", "CRM", "Lead Generation", "SEO", "Content Marketing"],
    color: "bg-green-100 text-green-700",
    icon: "📈"
  },
  {
    id: 3,
    name: "Customer Service",
    skills: ["Communication", "Problem Solving", "Patience", "Active Listening", "Empathy", "Multitasking"],
    color: "bg-purple-100 text-purple-700",
    icon: "🎧"
  },
  {
    id: 4,
    name: "Finance & Accounting",
    skills: ["Excel", "Financial Analysis", "Bookkeeping", "Tax Preparation", "Budgeting", "Auditing"],
    color: "bg-orange-100 text-orange-700",
    icon: "💰"
  },
  {
    id: 5,
    name: "Design & Creative",
    skills: ["Photoshop", "Illustrator", "UI/UX Design", "Graphic Design", "Video Editing", "Branding"],
    color: "bg-pink-100 text-pink-700",
    icon: "🎨"
  },
  {
    id: 6,
    name: "Operations",
    skills: ["Project Management", "Process Improvement", "Quality Control", "Supply Chain", "Logistics", "Planning"],
    color: "bg-indigo-100 text-indigo-700",
    icon: "⚙️"
  }
];

const trendingSkills = [
  { name: "Artificial Intelligence", demand: "High", growth: "+45%", jobs: "12k+" },
  { name: "Data Analysis", demand: "High", growth: "+38%", jobs: "8k+" },
  { name: "Digital Marketing", demand: "Medium", growth: "+25%", jobs: "15k+" },
  { name: "Cloud Computing", demand: "High", growth: "+42%", jobs: "6k+" },
  { name: "Mobile Development", demand: "Medium", growth: "+30%", jobs: "9k+" },
  { name: "Cybersecurity", demand: "High", growth: "+50%", jobs: "4k+" }
];

export default function SkillsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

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
                Develop Your Skills
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Learn in-demand skills and advance your career with expert-led courses
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <div className="relative md:col-span-2">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input 
                      placeholder="Search skills, courses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 border-0 focus-visible:ring-0"
                    />
                  </div>
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Search
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Trending Skills Section */}
          <section className="mb-16">
            <div className="flex items-center mb-8">
              <TrendingUp className="h-6 w-6 text-orange-500 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Trending Skills</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg text-gray-900">{skill.name}</h3>
                        <Badge 
                          variant={skill.demand === 'High' ? 'default' : 'secondary'}
                          className={skill.demand === 'High' ? 'bg-green-500' : ''}
                        >
                          {skill.demand} Demand
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Growth Rate:</span>
                          <span className="font-semibold text-green-600">{skill.growth}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Available Jobs:</span>
                          <span className="font-semibold text-blue-600">{skill.jobs}</span>
                        </div>
                      </div>
                      
                      <Button className="w-full" variant="outline">
                        Learn This Skill
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Skill Categories Section */}
          <section className="mb-16">
            <div className="flex items-center mb-8">
              <BookOpen className="h-6 w-6 text-blue-500 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Skill Categories</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillCategories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center text-2xl mr-4`}>
                          {category.icon}
                        </div>
                        <h3 className="font-bold text-xl text-gray-900">{category.name}</h3>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {category.skills.slice(0, 4).map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {category.skills.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{category.skills.length - 4} more
                          </Badge>
                        )}
                      </div>
                      
                      <Button className="w-full bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        Explore Category
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Learning Path Section */}
          <section className="mb-16">
            <div className="flex items-center mb-8">
              <Award className="h-6 w-6 text-purple-500 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Popular Learning Paths</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-linear-to-br from-blue-50 to-purple-50 border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Full Stack Developer</h3>
                  <p className="text-gray-600 mb-6">
                    Master both frontend and backend development with modern technologies
                  </p>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      15,000+ learners enrolled
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <BookOpen className="h-4 w-4 mr-2" />
                      12 courses • 6 months
                    </div>
                  </div>
                  <Button className="w-full bg-linear-to-r from-blue-600 to-purple-600">
                    Start Learning Path
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="bg-linear-to-br from-green-50 to-blue-50 border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Digital Marketing Expert</h3>
                  <p className="text-gray-600 mb-6">
                    Learn comprehensive digital marketing strategies and tools
                  </p>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2" />
                      8,500+ learners enrolled
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <BookOpen className="h-4 w-4 mr-2" />
                      8 courses • 4 months
                    </div>
                  </div>
                  <Button className="w-full bg-linear-to-r from-green-600 to-blue-600">
                    Start Learning Path
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Upskill?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of professionals advancing their careers with our expert-led courses
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Browse All Courses
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Take Skill Assessment
              </Button>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}