'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Clock, Briefcase, Heart } from 'lucide-react';
import Image from 'next/image';

interface JobCardProps {
  job: {
    id: number;
    title: string;
    company: string;
    location: string;
    salary: string;
    type: string;
    logo: string;
    urgent?: boolean;
    posted: string;
  };
  index?: number;
}

export default function JobCard({ job, index = 0 }: JobCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="h-full hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500 relative overflow-hidden">
        {job.urgent && (
          <div className="absolute top-0 right-0 bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded-bl-lg">
            URGENT
          </div>
        )}
        
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                <Image
                  src={job.logo}
                  alt={job.company}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-900 leading-tight">
                  {job.title}
                </h3>
                <p className="text-gray-600 font-medium">{job.company}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-500">
              <Heart className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center text-gray-600 text-sm">
              <MapPin className="h-4 w-4 mr-2" />
              {job.location}
            </div>
            <div className="flex items-center text-gray-600 text-sm">
              <Briefcase className="h-4 w-4 mr-2" />
              {job.salary}
            </div>
            <div className="flex items-center text-gray-600 text-sm">
              <Clock className="h-4 w-4 mr-2" />
              {job.posted}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
              {job.type}
            </Badge>
            <Button className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              Apply Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}