import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PropertyCard } from "@/components/property-card";
import { PropertyFiltersComponent } from "@/components/property-filters";
import { Button } from "@/components/ui/button";
import { Building2, Phone } from "lucide-react";
import { SiWhatsapp, SiInstagram, SiTiktok, SiSnapchat } from "react-icons/si";
import type { Property, PropertyFilters } from "@shared/schema";
import { ThemeToggle } from "@/components/theme-toggle";
import { Link } from "wouter";

export default function HomePage() {
  const [filters, setFilters] = useState<PropertyFilters>({});

  // Build query string from filters
  const queryString = new URLSearchParams();
  if (filters.minArea) queryString.set('minArea', filters.minArea.toString());
  if (filters.maxArea) queryString.set('maxArea', filters.maxArea.toString());
  if (filters.minPrice) queryString.set('minPrice', filters.minPrice.toString());
  if (filters.maxPrice) queryString.set('maxPrice', filters.maxPrice.toString());
  if (filters.location) queryString.set('location', filters.location);
  if (filters.facing) queryString.set('facing', filters.facing);
  if (filters.region) queryString.set('region', filters.region);
  if (filters.neighborhood) queryString.set('neighborhood', filters.neighborhood);
  if (filters.type) queryString.set('type', filters.type);
  if (filters.sortBy) queryString.set('sortBy', filters.sortBy);

  const queryUrl = queryString.toString() ? `/api/properties?${queryString.toString()}` : '/api/properties';

  const { data: properties = [], isLoading } = useQuery<Property[]>({
    queryKey: [queryUrl],
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative min-h-[70vh] bg-gradient-to-br from-primary/90 to-accent/90 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-6 pb-20">
          {/* Header */}
          <div className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-3">
              <Building2 className="h-10 w-10 text-white" />
              <h1 className="text-2xl md:text-3xl font-bold text-white">الطخيم العالميه للعقارات</h1>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link href="/admin">
                <Button variant="secondary" size="sm" data-testid="link-admin">
                  لوحة التحكم
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Content */}
          <div className="text-center space-y-6 max-w-4xl mx-auto mt-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              أفضل العروض العقارية
              <br />
              في مخطط الخير
            </h2>
            <p className="text-xl md:text-2xl text-white/90">
              استفد من عروضنا الحصرية على العقارات والأراضي بأسعار تنافسية
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-md p-6 border border-white/20">
                <p className="text-3xl md:text-4xl font-bold text-white" data-testid="text-total-properties">{properties.length}</p>
                <p className="text-white/80 mt-2">عقار متاح</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-md p-6 border border-white/20">
                <p className="text-3xl md:text-4xl font-bold text-white">3+</p>
                <p className="text-white/80 mt-2">مواقع مميزة</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-md p-6 border border-white/20 col-span-2 md:col-span-1">
                <p className="text-3xl md:text-4xl font-bold text-white">100%</p>
                <p className="text-white/80 mt-2">خدمة احترافية</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <PropertyFiltersComponent 
                onFiltersChange={setFilters}
                propertiesCount={properties.length}
              />
            </div>
          </div>

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-96 bg-muted animate-pulse rounded-md" />
                ))}
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center py-20">
                <Building2 className="h-20 w-20 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">لا توجد عقارات</h3>
                <p className="text-muted-foreground">جرب تغيير معايير البحث</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-20 bg-gradient-to-br from-accent/20 to-primary/20 mt-12">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">أطلب عقارك الآن</h2>
          <p className="text-xl text-muted-foreground">
            اتصل بنا أو تواصل معنا عبر الواتساب واحصل على العرض المناسب!
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="bg-[#25D366] hover:bg-[#20bd5a] text-white" asChild data-testid="button-whatsapp-cta">
              <a href="https://api.whatsapp.com/send/?phone=966552228120&text=أرغب في طلب عقار" target="_blank" rel="noopener noreferrer">
                <SiWhatsapp className="ml-2 h-5 w-5" />
                راسلنا عبر واتساب
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild data-testid="button-call-cta">
              <a href="tel:+966552228120">
                <Phone className="ml-2 h-5 w-5" />
                اتصل بنا
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-card-border py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h3 className="text-xl font-bold">تابعونا على وسائل التواصل الاجتماعي</h3>
            <div className="flex items-center justify-center gap-4">
              <Button variant="ghost" size="icon" asChild data-testid="link-instagram">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <SiInstagram className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild data-testid="link-tiktok">
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                  <SiTiktok className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild data-testid="link-snapchat">
                <a href="https://snapchat.com" target="_blank" rel="noopener noreferrer">
                  <SiSnapchat className="h-6 w-6" />
                </a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 الطخيم العالميه للعقارات. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
