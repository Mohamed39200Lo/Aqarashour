import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, MapPin, Maximize2, Navigation, DollarSign, Building2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SiWhatsapp } from "react-icons/si";
import type { Property } from "@shared/schema";
import { ThemeToggle } from "@/components/theme-toggle";

const statusColors = {
  "متاح": "bg-chart-3 text-white",
  "محجوز": "bg-chart-2 text-accent-foreground",
  "مباع": "bg-muted text-muted-foreground"
};

export default function PropertyDetailsPage() {
  const { id } = useParams();
  
  const { data: property, isLoading } = useQuery<Property>({
    queryKey: [`/api/properties/${id}`],
  });

  const whatsappMessage = property ? `مرحباً، أرغب في الاستفسار عن ${property.title}` : "";
  const whatsappUrl = `https://api.whatsapp.com/send/?phone=966552228120&text=${encodeURIComponent(whatsappMessage)}`;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="h-20 w-20 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Building2 className="h-20 w-20 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">العقار غير موجود</h2>
          <Link href="/">
            <Button>العودة للرئيسية</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" data-testid="button-back">
                <ArrowRight className="ml-2 h-5 w-5" />
                العودة للرئيسية
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Property Image & Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative aspect-video rounded-md overflow-hidden">
              <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-full object-cover"
                data-testid="img-property-main"
              />
              <div className="absolute top-4 right-4 flex gap-2">
                <Badge className={statusColors[property.status as keyof typeof statusColors]} data-testid="badge-status">
                  {property.status}
                </Badge>
                <Badge variant="secondary" className="backdrop-blur-sm bg-background/80" data-testid="badge-type">
                  {property.type}
                </Badge>
              </div>
            </div>

            {/* Title & Location */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-title">{property.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5" />
                <span className="text-lg" data-testid="text-location">{property.location}</span>
              </div>
            </div>

            {/* Specs Grid */}
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">المواصفات</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-md">
                  <Maximize2 className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold" data-testid="text-area">{property.area}</p>
                  <p className="text-sm text-muted-foreground">متر مربع</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-md">
                  <Navigation className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold" data-testid="text-facing">{property.facing}</p>
                  <p className="text-sm text-muted-foreground">الواجهة</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-md">
                  <DollarSign className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold" data-testid="text-street">{property.street}م</p>
                  <p className="text-sm text-muted-foreground">عرض الشارع</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-md">
                  <Building2 className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold" data-testid="text-type">{property.type}</p>
                  <p className="text-sm text-muted-foreground">النوع</p>
                </div>
              </div>
            </Card>

            {/* Description */}
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">الوصف</h2>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-description">
                {property.description}
              </p>
            </Card>
          </div>

          {/* Sidebar - Contact Card */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">السعر</p>
                <p className="text-4xl font-bold text-primary" data-testid="text-price">
                  {property.price.toLocaleString('ar-SA')}
                  <span className="text-2xl mr-2">ر.س</span>
                </p>
              </div>

              <div className="space-y-3 pt-6 border-t border-border">
                <Button 
                  size="lg" 
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white"
                  asChild
                  data-testid="button-whatsapp"
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <SiWhatsapp className="ml-2 h-5 w-5" />
                    تواصل عبر واتساب
                  </a>
                </Button>

                <Button 
                  size="lg" 
                  variant="outline"
                  className="w-full"
                  asChild
                  data-testid="button-call"
                >
                  <a href="tel:+966552228120">
                    <Phone className="ml-2 h-5 w-5" />
                    اتصل بنا الآن
                  </a>
                </Button>
              </div>

              <div className="pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground text-center">
                  نحن هنا لمساعدتك في العثور على العقار المناسب
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
