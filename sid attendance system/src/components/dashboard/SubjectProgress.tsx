import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Subject } from '@/types';
import AnimatedCounter from '@/components/ui/animated-counter';

interface SubjectProgressProps {
  subjects: Subject[];
}

const SubjectProgress: React.FC<SubjectProgressProps> = ({ subjects }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-800">Subject-wise Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.id}
              className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-800">{subject.name}</h4>
                <div className="flex items-center gap-2">
                  <AnimatedCounter 
                    value={subject.percentage} 
                    suffix="%" 
                    className="font-bold text-lg"
                    duration={1000 + index * 200}
                  />
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: subject.color }}
                  />
                </div>
              </div>
              
              <Progress 
                value={subject.percentage} 
                className="h-2 mb-2"
              />
              
              <div className="flex justify-between text-sm text-gray-600">
                <span>
                  <AnimatedCounter value={subject.attendedClasses} duration={800 + index * 100} />
                  /{subject.totalClasses} classes
                </span>
                <span className={`font-medium ${
                  subject.percentage >= 85 ? 'text-green-600' :
                  subject.percentage >= 75 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {subject.percentage >= 85 ? 'Excellent' :
                   subject.percentage >= 75 ? 'Good' : 'Needs Improvement'}
                </span>
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SubjectProgress;