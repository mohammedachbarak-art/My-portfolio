"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type EyePanelProps = {
  title: string;
  subtitle: string;
  delay: number;
};

const floatAnimation = {
  animate: { y: [0, -10, 0] },
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

const fields = [
  { id: "sph", label: "SPH", placeholder: "+2.00", step: "0.25" },
  { id: "cyl", label: "CYL", placeholder: "-1.25", step: "0.25" },
  { id: "axis", label: "Axis", placeholder: "180", step: "1" },
  { id: "pd", label: "PD", placeholder: "63", step: "0.5" }
];

const lensIndexOptions = [
  {
    id: "1.56",
    label: "1.56",
    description: "Standard clarity for everyday use.",
    price: 0
  },
  {
    id: "1.67",
    label: "1.67",
    description: "High-index thin profile for premium optics.",
    price: 48
  },
  {
    id: "1.74",
    label: "1.74",
    description: "Ultra-thin refraction for clinical precision.",
    price: 92
  }
];

const coatingOptions = [
  {
    id: "clear",
    label: "ClearShield AR",
    description: "Anti-reflective, lab-certified.",
    price: 0
  },
  {
    id: "blueshield",
    label: "BlueShield AR",
    description: "Blue-light filtration for clinical environments.",
    price: 24
  },
  {
    id: "hydra",
    label: "HydraSeal",
    description: "Anti-fog, anti-scratch hydrophobic layer.",
    price: 36
  }
];

function EyePanel({ title, subtitle, delay }: EyePanelProps) {
  return (
    <motion.div
      animate={floatAnimation.animate}
      transition={{ ...floatAnimation.transition, delay }}
      className="h-full"
    >
      <Card className="h-full border-white/60 bg-white/65">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">{title}</CardTitle>
            <span className="rounded-full border border-blue-200/70 bg-blue-50/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-blue-500">
              {subtitle}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={`${title}-${field.id}`} className="space-y-2">
                <Label htmlFor={`${title}-${field.id}`}>{field.label}</Label>
                <Input
                  id={`${title}-${field.id}`}
                  name={`${title}-${field.id}`}
                  type="number"
                  step={field.step}
                  placeholder={field.placeholder}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

type Option = {
  id: string;
  label: string;
  description: string;
  price: number;
};

type OptionButtonProps = {
  option: Option;
  selected: boolean;
  onClick: () => void;
};

function OptionButton({ option, selected, onClick }: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-start justify-between gap-6 rounded-2xl border px-4 py-3 text-left transition hover:-translate-y-0.5",
        selected
          ? "border-slate-900/40 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.12)]"
          : "border-white/70 bg-white/60 hover:border-slate-200"
      )}
    >
      <div>
        <p className="text-sm font-semibold text-slate-900">{option.label}</p>
        <p className="mt-1 text-xs text-slate-500">{option.description}</p>
      </div>
      <span className="rounded-full border border-blue-100/80 bg-blue-50/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-500">
        {option.price === 0 ? "Included" : `+$${option.price}`}
      </span>
    </button>
  );
}

function PriceTicker({ value }: { value: number }) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <div className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-glass backdrop-blur-2xl">
      <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-slate-500">
        Estimated Price
      </p>
      <div className="mt-4 flex items-end gap-2">
        <span className="text-2xl font-semibold text-slate-900">$</span>
        <div className="relative h-9 overflow-hidden">
          <motion.span
            key={value}
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="block text-3xl font-semibold text-slate-900"
          >
            {value.toFixed(2)}
          </motion.span>
        </div>
      </div>
      <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-slate-500">
        per lens pair · ex works
      </p>
    </div>
  );
}

export default function RxOrderEngine() {
  const [selectedIndex, setSelectedIndex] = useState<Option>(lensIndexOptions[1]);
  const [selectedCoating, setSelectedCoating] = useState<Option>(coatingOptions[0]);

  const estimatedPrice = useMemo(() => {
    const basePrice = 180;
    return basePrice + selectedIndex.price + selectedCoating.price;
  }, [selectedIndex, selectedCoating]);

  return (
    <section id="portal" className="relative z-10 py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-slate-500">
            Rx Order Engine
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Prescription intake with clinical precision and zero friction.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Capture right and left eye specifications in a glass-finish workspace
            that mirrors the laboratory workflow.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <EyePanel title="Right Eye" subtitle="OD" delay={0} />
          <EyePanel title="Left Eye" subtitle="OS" delay={0.6} />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Card className="border-white/60 bg-white/65">
            <CardHeader>
              <CardTitle>Lens Index</CardTitle>
              <p className="text-sm text-slate-500">
                Select the refraction index for thickness and optical performance.
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {lensIndexOptions.map((option) => (
                <OptionButton
                  key={option.id}
                  option={option}
                  selected={selectedIndex.id === option.id}
                  onClick={() => setSelectedIndex(option)}
                />
              ))}
            </CardContent>
          </Card>

          <div className="flex flex-col gap-6">
            <Card className="border-white/60 bg-white/65">
              <CardHeader>
                <CardTitle>Coatings</CardTitle>
                <p className="text-sm text-slate-500">
                  Add surface protection aligned with clinical environments.
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                {coatingOptions.map((option) => (
                  <OptionButton
                    key={option.id}
                    option={option}
                    selected={selectedCoating.id === option.id}
                    onClick={() => setSelectedCoating(option)}
                  />
                ))}
              </CardContent>
            </Card>

            <PriceTicker value={estimatedPrice} />
          </div>
        </div>
      </div>
    </section>
  );
}
