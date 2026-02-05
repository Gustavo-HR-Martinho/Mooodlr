import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"
import { Badge } from "@/components/ui/badge";

import { cn } from "@/lib/utils"

const moods = [
  {
    label: "Muito triste",
    icon: "/images/moods/Mood_1.svg",
    color: "#CD3826",
  },
  {
    label: "Triste",
    icon: "/images/moods/Mood_2.svg",
    color: "#e06138",
  },
  {
    label: "Neutro",
    icon: "/images/moods/Mood_3.svg",
    color: "#f8984b",
  },
  {
    label: "Feliz",
    icon: "/images/moods/Mood_4.svg",
    color: "#feda55",
  },
  {
    label: "Muito Feliz",
    icon: "/images/moods/Mood_5.svg",
    color: "#abc746",
  },
  {
    label: "Extremamente Feliz",
    icon: "/images/moods/Mood_6.svg",
    color: "#359e66",
  }
];

function MoodSlider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          "bg-white/10 border border-white/20 relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-3 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
        )}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn(
            "absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full transition-colors"
          )}
          style={{
            backgroundColor: moods[_values[0]].color,
          }}
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className={`block size-16 shrink-0 rounded-full bg-cover bg-no-repeat shadow-sm focus:outline-none`}
          style={{
            // backgroundImage: `url(/images/moods/Mood${[_values[index]+1]}.png)`,
            backgroundImage: `url(${moods[_values[index]].icon})`,
          }}
        >
          <Badge className="absolute -bottom-10 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full corner-squircle">
            {moods[_values[index]].label}
          </Badge>
        </SliderPrimitive.Thumb>
      ))}
    </SliderPrimitive.Root>
  )
}

export { MoodSlider }
