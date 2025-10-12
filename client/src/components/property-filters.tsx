import { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import type { PropertyFilters } from "@shared/schema";

interface PropertyFiltersProps {
  onFiltersChange: (filters: PropertyFilters) => void;
  propertiesCount: number;
}

export function PropertyFiltersComponent({ onFiltersChange, propertiesCount }: PropertyFiltersProps) {
  const [areaRange, setAreaRange] = useState<[number, number]>([64, 1324]);
  const [priceRange, setPriceRange] = useState<[number, number]>([550000, 3800000]);
  const [location, setLocation] = useState<string>("");
  const [facing, setFacing] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("");

  useEffect(() => {
    const filters: PropertyFilters = {
      minArea: areaRange[0],
      maxArea: areaRange[1],
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
    };

    if (location) filters.location = location;
    if (facing) filters.facing = facing;
    if (status) filters.status = status;
    if (sortBy) filters.sortBy = sortBy as any;

    onFiltersChange(filters);
  }, [areaRange, priceRange, location, facing, status, sortBy, onFiltersChange]);

  const resetFilters = () => {
    setAreaRange([64, 1324]);
    setPriceRange([550000, 3800000]);
    setLocation("");
    setFacing("");
    setStatus("");
    setSortBy("");
  };

  return (
    <div className="bg-card border border-card-border rounded-md p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">تصفية النتائج</h2>
        <Button variant="ghost" size="sm" onClick={resetFilters} data-testid="button-reset-filters">
          <RotateCcw className="h-4 w-4 ml-2" />
          إعادة تعيين
        </Button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-3 block">المساحة (م²)</label>
          <Slider
            value={areaRange}
            onValueChange={(value) => setAreaRange(value as [number, number])}
            min={64}
            max={1324}
            step={10}
            className="mb-2"
            data-testid="slider-area"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span data-testid="text-area-min">{areaRange[0]} م</span>
            <span data-testid="text-area-max">{areaRange[1]} م</span>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-3 block">السعر (ر.س)</label>
          <Slider
            value={priceRange}
            onValueChange={(value) => setPriceRange(value as [number, number])}
            min={550000}
            max={3800000}
            step={10000}
            className="mb-2"
            data-testid="slider-price"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span data-testid="text-price-min">{priceRange[0].toLocaleString('ar-SA')} ر.س</span>
            <span data-testid="text-price-max">{priceRange[1].toLocaleString('ar-SA')} ر.س</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-2 block">الواجهة</label>
            <Select value={facing} onValueChange={setFacing}>
              <SelectTrigger data-testid="select-facing">
                <SelectValue placeholder="اختر الواجهة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">الكل</SelectItem>
                <SelectItem value="شرقي">شرقي</SelectItem>
                <SelectItem value="غربي">غربي</SelectItem>
                <SelectItem value="شمالي">شمالي</SelectItem>
                <SelectItem value="جنوبي">جنوبي</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">الحالة</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger data-testid="select-status">
                <SelectValue placeholder="اختر الحالة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">الكل</SelectItem>
                <SelectItem value="متاح">متاح</SelectItem>
                <SelectItem value="محجوز">محجوز</SelectItem>
                <SelectItem value="مباع">مباع</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">ترتيب حسب</label>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger data-testid="select-sort">
              <SelectValue placeholder="اختر طريقة الترتيب" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price_asc">السعر من أقل لأعلى</SelectItem>
              <SelectItem value="price_desc">السعر من أعلى لأقل</SelectItem>
              <SelectItem value="area_asc">المساحة من أقل لأعلى</SelectItem>
              <SelectItem value="area_desc">المساحة من أعلى لأقل</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground text-center" data-testid="text-results-count">
          عدد النتائج: <span className="font-bold text-foreground">{propertiesCount}</span>
        </p>
      </div>
    </div>
  );
}
