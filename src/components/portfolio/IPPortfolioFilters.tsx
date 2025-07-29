
import React from "react";
import { Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface FilterState {
  categories: string[];
  types: string[];
  status: string[];
  valueRange: [number, number];
  rating: number;
}

interface IPPortfolioFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

const IPPortfolioFilters: React.FC<IPPortfolioFiltersProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
}) => {
  const categories = ["Technology", "Design", "Branding", "Digital", "Manufacturing"];
  const types = ["Patent", "Trademark", "Copyright", "Design Patent", "Trade Secret"];
  const statuses = ["Active", "Pending", "Confidential", "Expired"];

  const handleCategoryChange = (category: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, category]
      : filters.categories.filter(c => c !== category);
    onFiltersChange({ ...filters, categories: newCategories });
  };

  const handleTypeChange = (type: string, checked: boolean) => {
    const newTypes = checked
      ? [...filters.types, type]
      : filters.types.filter(t => t !== type);
    onFiltersChange({ ...filters, types: newTypes });
  };

  const handleStatusChange = (status: string, checked: boolean) => {
    const newStatuses = checked
      ? [...filters.status, status]
      : filters.status.filter(s => s !== status);
    onFiltersChange({ ...filters, status: newStatuses });
  };

  const activeFiltersCount = 
    filters.categories.length + 
    filters.types.length + 
    filters.status.length + 
    (filters.rating > 0 ? 1 : 0);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative">
          <Filter className="h-4 w-4 mr-2" />
          Advanced Filters
          {activeFiltersCount > 0 && (
            <Badge className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-blue-600">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent className="w-80">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            Advanced Filters
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClearFilters}
              className="h-auto p-1 text-gray-500 hover:text-gray-700"
            >
              <X className="h-4 w-4" />
            </Button>
          </SheetTitle>
          <SheetDescription>
            Refine your IP portfolio search with advanced filtering options.
          </SheetDescription>
        </SheetHeader>
        
        <div className="space-y-6 mt-6">
          {/* Categories */}
          <div>
            <h3 className="font-medium mb-3">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={category}
                    checked={filters.categories.includes(category)}
                    onCheckedChange={(checked) => 
                      handleCategoryChange(category, checked as boolean)
                    }
                  />
                  <Label htmlFor={category} className="text-sm">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          
          {/* Types */}
          <div>
            <h3 className="font-medium mb-3">IP Types</h3>
            <div className="space-y-2">
              {types.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={type}
                    checked={filters.types.includes(type)}
                    onCheckedChange={(checked) => 
                      handleTypeChange(type, checked as boolean)
                    }
                  />
                  <Label htmlFor={type} className="text-sm">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          
          {/* Status */}
          <div>
            <h3 className="font-medium mb-3">Status</h3>
            <div className="space-y-2">
              {statuses.map((status) => (
                <div key={status} className="flex items-center space-x-2">
                  <Checkbox
                    id={status}
                    checked={filters.status.includes(status)}
                    onCheckedChange={(checked) => 
                      handleStatusChange(status, checked as boolean)
                    }
                  />
                  <Label htmlFor={status} className="text-sm">
                    {status}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          
          {/* Value Range */}
          <div>
            <h3 className="font-medium mb-3">Value Range</h3>
            <div className="space-y-2">
              <Slider
                value={filters.valueRange}
                onValueChange={(value) => 
                  onFiltersChange({ ...filters, valueRange: value as [number, number] })
                }
                max={5000000}
                min={0}
                step={100000}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>${(filters.valueRange[0] / 1000000).toFixed(1)}M</span>
                <span>${(filters.valueRange[1] / 1000000).toFixed(1)}M</span>
              </div>
            </div>
          </div>
          
          {/* Minimum Rating */}
          <div>
            <h3 className="font-medium mb-3">Minimum Rating</h3>
            <div className="space-y-2">
              <Slider
                value={[filters.rating]}
                onValueChange={(value) => 
                  onFiltersChange({ ...filters, rating: value[0] })
                }
                max={5}
                min={0}
                step={0.5}
                className="w-full"
              />
              <div className="text-sm text-gray-600">
                {filters.rating > 0 ? `${filters.rating}+ stars` : "Any rating"}
              </div>
            </div>
          </div>
        </div>
        
        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="mt-6 pt-6 border-t">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">Active Filters</h3>
              <Button variant="ghost" size="sm" onClick={onClearFilters}>
                Clear All
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.categories.map((category) => (
                <Badge key={category} variant="secondary" className="text-xs">
                  {category}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 ml-1"
                    onClick={() => handleCategoryChange(category, false)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              ))}
              {filters.types.map((type) => (
                <Badge key={type} variant="secondary" className="text-xs">
                  {type}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 ml-1"
                    onClick={() => handleTypeChange(type, false)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              ))}
              {filters.status.map((status) => (
                <Badge key={status} variant="secondary" className="text-xs">
                  {status}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 ml-1"
                    onClick={() => handleStatusChange(status, false)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              ))}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default IPPortfolioFilters;
