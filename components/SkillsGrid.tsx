"use client";

import { motion } from "framer-motion";

interface SkillCategory {
  name: string;
  skills: string[];
}

interface SkillsGridProps {
  categories: SkillCategory[];
}

export default function SkillsGrid({ categories }: SkillsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category, categoryIndex) => (
        <motion.div
          key={category.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
          className="glass rounded-lg p-6"
        >
          <h3 className="text-xl font-bold mb-4 gradient-text">
            {category.name}
          </h3>
          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill, skillIndex) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.3,
                  delay: categoryIndex * 0.1 + skillIndex * 0.05,
                }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-4 py-2 bg-primary/10 text-primary text-sm rounded-lg border border-primary/20 hover:border-primary/50 transition-all cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

