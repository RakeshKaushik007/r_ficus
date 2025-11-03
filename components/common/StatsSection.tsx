// components/common/StatsSection.tsx
import React from "react";

interface Stat {
  label: string;
  description: string;
}

export const StatsSection: React.FC<{ stats: Stat[] }> = ({ stats }) => (
  <section className="py-12 bg-gray-50">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
      {stats.map((stat, idx) => (
        <div key={idx}>
          <h3 className="text-3xl font-bold text-blue-600">{stat.label}</h3>
          <p className="text-gray-700 mt-2">{stat.description}</p>
        </div>
      ))}
    </div>
  </section>
);