import React from "react";
import { DollarSign } from "lucide-react";
import Link from "next/link";

export default function Logo({ size = "default" }) {
  const sizes = {
    small: "text-xl",
    default: "text-2xl",
    large: "text-4xl",
  };

  const iconSizes = {
    small: 20,
    default: 28,
    large: 40,
  };

  return (
    <Link href={`/`} className="flex items-center gap-2">
      <div className="bg-green-600 p-2 rounded-lg">
        <DollarSign
          className="text-white"
          size={iconSizes[size]}
          strokeWidth={2.5}
        />
      </div>
      <span className={`font-bold text-gray-900 ${sizes[size]}`}>
        Fin<span className="text-green-600">Salary</span>
      </span>
    </Link>
  );
}
