import React from 'react';
import * as Slider from '@radix-ui/react-slider';
import { cn } from '../../utils/cn';

interface RangeSliderProps {
  min: number;
  max: number;
  value: number[];
  onChange: (value: number[]) => void;
  step?: number;
  className?: string;
}

export function RangeSlider({ 
  min, 
  max, 
  value, 
  onChange,
  step = 1,
  className 
}: RangeSliderProps) {
  return (
    <Slider.Root
      className={cn("relative flex items-center w-full h-5", className)}
      min={min}
      max={max}
      value={value}
      onValueChange={onChange}
      step={step}
    >
      <Slider.Track className="relative h-1 grow rounded-full bg-white/10">
        <Slider.Range className="absolute h-full rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-dark" />
      </Slider.Track>
      {value.map((_, i) => (
        <Slider.Thumb
          key={i}
          className="block w-5 h-5 bg-white rounded-full shadow-lg hover:bg-gray-50 
                   focus:outline-none focus:ring-2 focus:ring-gold/50"
        />
      ))}
    </Slider.Root>
  );
}