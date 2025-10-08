"use client";

import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

interface Filters {
  minPrice: number;
  maxPrice: number;
  minCapacity: number;
  yachtType: string;
  availableOnly: boolean;
}

interface FilterPanelProps {
  filters: Filters;
  setFilters: (filters: Filters) => void;
}

export function FilterPanel({ filters, setFilters }: FilterPanelProps) {
  const handlePriceChange = (values: number[]) => {
    setFilters({
      ...filters,
      minPrice: values[0],
      maxPrice: values[1]
    });
  };

  const handleCapacityChange = (values: number[]) => {
    setFilters({
      ...filters,
      minCapacity: values[0]
    });
  };

  const handleReset = () => {
    setFilters({
      minPrice: 0,
      maxPrice: 5000,
      minCapacity: 0,
      yachtType: "all",
      availableOnly: true
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 sticky top-24 border dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
        >
          Reset
        </Button>
      </div>

      <div className="space-y-6">
        {/* Price Range */}
        <div>
          <Label className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 block">
            Price Range (per day)
          </Label>
          <div className="px-2">
            <Slider
              min={0}
              max={5000}
              step={100}
              value={[filters.minPrice, filters.maxPrice]}
              onValueChange={handlePriceChange}
              className="mb-4"
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">${filters.minPrice}</span>
            <span className="text-gray-600 dark:text-gray-400">${filters.maxPrice}</span>
          </div>
        </div>

        {/* Capacity */}
        <div>
          <Label className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 block">
            Minimum Capacity
          </Label>
          <div className="px-2">
            <Slider
              min={0}
              max={20}
              step={1}
              value={[filters.minCapacity]}
              onValueChange={handleCapacityChange}
              className="mb-4"
            />
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {filters.minCapacity} {filters.minCapacity === 1 ? "guest" : "guests"} minimum
          </div>
        </div>

        {/* Yacht Type */}
        <div>
          <Label className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 block">
            Yacht Type
          </Label>
          <RadioGroup
            value={filters.yachtType}
            onValueChange={(value) => setFilters({ ...filters, yachtType: value })}
          >
            <div className="flex items-center space-x-2 mb-2">
              <RadioGroupItem value="all" id="all"/>
              <Label htmlFor="all" className="font-normal cursor-pointer dark:text-gray-300">
                All Types
              </Label>
            </div>
            <div className="flex items-center space-x-2 mb-2">
              <RadioGroupItem value="Motor Yacht" id="motor"/>
              <Label htmlFor="motor" className="font-normal cursor-pointer dark:text-gray-300">
                Motor Yacht
              </Label>
            </div>
            <div className="flex items-center space-x-2 mb-2">
              <RadioGroupItem value="Sailing Yacht" id="sailing"/>
              <Label htmlFor="sailing" className="font-normal cursor-pointer dark:text-gray-300">
                Sailing Yacht
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Catamaran" id="catamaran"/>
              <Label htmlFor="catamaran" className="font-normal cursor-pointer dark:text-gray-300">
                Catamaran
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Availability */}
        <div className="flex items-center justify-between pt-4 border-t dark:border-gray-700">
          <Label htmlFor="available" className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Show Available Only
          </Label>
          <Switch
            id="available"
            checked={filters.availableOnly}
            onCheckedChange={(checked) => setFilters({ ...filters, availableOnly: checked })}
          />
        </div>
      </div>
    </div>
  );
}