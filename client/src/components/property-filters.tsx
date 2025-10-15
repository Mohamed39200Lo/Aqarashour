import { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import type { PropertyFilters } from "@shared/schema";
import { neighborhoodsByRegion } from "@shared/schema";

interface PropertyFiltersProps {
  onFiltersChange: (filters: PropertyFilters) => void;
  propertiesCount: number;
}

export function PropertyFiltersComponent({ onFiltersChange, propertiesCount }: PropertyFiltersProps) {
  const [areaRange, setAreaRange] = useState<[number, number]>([64, 1324]);
  const [priceRange, setPriceRange] = useState<[number, number]>([550000, 3800000]);
  const [location, setLocation] = useState<string>("");
  const [facing, setFacing] = useState<string>("");
  const [region, setRegion] = useState<string>("");
  const [neighborhood, setNeighborhood] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("");

  // Get available neighborhoods for selected region
  const availableNeighborhoods = region && region !== "all" 
    ? neighborhoodsByRegion[region] || []
    : [];

  // Reset neighborhood when region changes
  useEffect(() => {
    if (region && region !== "all") {
      setNeighborhood("");
    }
  }, [region]);

  useEffect(() => {
    const filters: PropertyFilters = {
      minArea: areaRange[0],
      maxArea: areaRange[1],
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
    };

    if (location) filters.location = location;
    if (facing) filters.facing = facing;
    if (region) filters.region = region;
    if (neighborhood) filters.neighborhood = neighborhood;
    if (sortBy) filters.sortBy = sortBy as any;

    onFiltersChange(filters);
  }, [areaRange, priceRange, location, facing, region, neighborhood, sortBy, onFiltersChange]);

  const resetFilters = () => {
    setAreaRange([64, 1324]);
    setPriceRange([550000, 3800000]);
    setLocation("");
    setFacing("");
    setRegion("");
    setNeighborhood("");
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

        <div>
          <label className="text-sm font-medium mb-2 block">المنطقة</label>
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger data-testid="select-region">
              <SelectValue placeholder="اختر المنطقة" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">الكل</SelectItem>
              <SelectItem value="شمال الرياض">شمال الرياض</SelectItem>
              <SelectItem value="جنوب الرياض">جنوب الرياض</SelectItem>
              <SelectItem value="شرق الرياض">شرق الرياض</SelectItem>
              <SelectItem value="غرب الرياض">غرب الرياض</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {region && region !== "all" && availableNeighborhoods.length > 0 && (
          <div>
            <label className="text-sm font-medium mb-2 block">الحي</label>
            <Select value={neighborhood} onValueChange={setNeighborhood}>
              <SelectTrigger data-testid="select-neighborhood">
                <SelectValue placeholder="اختر الحي" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الأحياء</SelectItem>
                {availableNeighborhoods.map((n) => (
                  <SelectItem key={n} value={n}>{n}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4">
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
