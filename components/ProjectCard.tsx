"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  problem: string;
  impact: string;
  githubUrl?: string;
  demoUrl?: string;
  index: number;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  features,
  problem,
  impact,
  githubUrl,
  demoUrl,
  index,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass rounded-lg p-6 md:p-8 hover:border-primary/50 transition-all duration-300 group"
    >
      <h3 className="text-2xl font-bold mb-3 gradient-text group-hover:scale-105 transition-transform">
        {title}
      </h3>
      <p className="text-gray-300 mb-4 leading-relaxed">{description}</p>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-primary mb-2">Problem Solved:</h4>
        <p className="text-gray-400 text-sm">{problem}</p>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-primary mb-2">Impact:</h4>
        <p className="text-gray-400 text-sm">{impact}</p>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-primary mb-2">Key Features:</h4>
        <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
          {features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-semibold text-primary mb-2">Technologies:</h4>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        {githubUrl && (
          <Button
            variant="outline"
            size="sm"
            asChild
            className="flex-1"
          >
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              View Code
            </a>
          </Button>
        )}
        {demoUrl && (
          <Button
            variant="outline"
            size="sm"
            asChild
            className="flex-1"
          >
            <a href={demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Live Demo
            </a>
          </Button>
        )}
      </div>
    </motion.div>
  );
}

