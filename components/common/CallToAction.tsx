// components/common/CallToAction.tsx
import React from "react";
import { Button } from "../atoms/Button";

interface CallToActionProps {
  heading: string;
  actions: string[];
}

export const CallToAction: React.FC<CallToActionProps> = ({ heading, actions }) => (
  <section className="py-16 text-center">
    <h2 className="text-2xl font-semibold mb-6">{heading}</h2>
    <div className="flex justify-center gap-4 flex-wrap">
      {actions.map((action, idx) => (
        <Button key={idx} label={action} />
      ))}
    </div>
  </section>
);