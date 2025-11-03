// components/common/HeroSection.tsx
import React from "react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ title, subtitle }) => (
  <section className="py-16 text-center">
    <h1 className="text-4xl font-bold mb-4">{title}</h1>
    <p className="text-lg text-gray-600">{subtitle}</p>
  </section>
);