"use client";

import React from "react";

interface SimpleBackgroundProps {
  className?: string;
}

const SimpleBackground = ({ className = "" }: SimpleBackgroundProps) => {
  return (
    <div
      className={`fixed inset-0 -z-10 bg-black ${className}`}
      aria-hidden="true"
    />
  );
};

export default SimpleBackground;
