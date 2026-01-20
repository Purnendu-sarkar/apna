'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

interface CategoryCardProps {
    category: {
        id: number;
        title: string;
        icon: string;
        jobs: string;
        color: string;
    };
    index?: number;
}

export default function CategoryCard({ category, index = 0 }: CategoryCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
        >
            <Link href={`/jobs?category=${category.title.toLowerCase()}`}>
                <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-linear-to-br from-white to-gray-50">
                    <CardContent className="p-6 text-center">
                        <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl ${category.color} flex items-center justify-center text-2xl`}>
                            {category.icon}
                        </div>
                        <h3 className="font-semibold text-lg text-gray-900 mb-2">
                            {category.title}
                        </h3>
                        <p className="text-gray-600 text-sm font-medium">
                            {category.jobs}
                        </p>
                    </CardContent>
                </Card>
            </Link>
        </motion.div>
    );
}