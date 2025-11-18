"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

interface TimelineItem {
  title: string;
  company: string;
  location?: string;
  period: string;
  description: string[];
  achievements?: string[];
}

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/30 hidden md:block" />

      <div className="space-y-12">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative pl-0 md:pl-20"
          >
            {/* Timeline dot */}
            <div className="absolute left-6 top-2 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block" />

            <div className="glass rounded-lg p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-1 gradient-text">
                    {item.title}
                  </h3>
                  <p className="text-lg text-gray-300">{item.company}</p>
                </div>
                <div className="flex flex-col md:items-end mt-2 md:mt-0">
                  <div className="flex items-center text-gray-400 text-sm mb-1">
                    <Calendar className="mr-2 h-4 w-4" />
                    {item.period}
                  </div>
                  {item.location && (
                    <div className="flex items-center text-gray-400 text-sm">
                      <MapPin className="mr-2 h-4 w-4" />
                      {item.location}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                {item.description.map((desc, idx) => (
                  <p key={idx} className="text-gray-300 leading-relaxed">
                    {desc}
                  </p>
                ))}
              </div>

              {item.achievements && item.achievements.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <h4 className="text-sm font-semibold text-primary mb-2">
                    Key Achievements:
                  </h4>
                  <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
                    {item.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

