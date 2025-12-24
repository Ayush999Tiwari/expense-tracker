"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

interface ColorPickerProps {
  value: string
  onChange: (value: string) => void
}

const predefinedColors = [
  "#ef4444", // red
  "#f97316", // orange
  "#f59e0b", // amber
  "#84cc16", // lime
  "#10b981", // emerald
  "#06b6d4", // cyan
  "#3b82f6", // blue
  "#8b5cf6", // violet
  "#d946ef", // fuchsia
  "#ec4899", // pink
]

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  const [color, setColor] = useState(value || "#3b82f6")
  
  const handleColorChange = (newColor: string) => {
    setColor(newColor)
    onChange(newColor)
  }

  return (
    <div className="flex w-full gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-[40px] p-0 border-2",
              !color && "border-dashed"
            )}
            style={{ backgroundColor: color }}
          >
            <span className="sr-only">Open color picker</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64">
          <div className="grid grid-cols-5 gap-2">
            {predefinedColors.map((presetColor) => (
              <div
                key={presetColor}
                style={{ backgroundColor: presetColor }}
                className="h-6 w-6 cursor-pointer rounded-md border border-muted"
                onClick={() => handleColorChange(presetColor)}
              >
                {color.toLowerCase() === presetColor.toLowerCase() && (
                  <div className="flex h-full items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <div
              className="h-8 w-8 rounded-md border"
              style={{ backgroundColor: color }}
            />
            <Input
              id="custom-color"
              value={color}
              onChange={(e) => handleColorChange(e.target.value)}
              className="font-mono"
            />
          </div>
        </PopoverContent>
      </Popover>
      <Input 
        value={color} 
        onChange={(e) => handleColorChange(e.target.value)}
        className="font-mono"
      />
    </div>
  )
}