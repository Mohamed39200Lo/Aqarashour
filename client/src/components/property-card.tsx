import { Link } from "wouter";
import { MapPin, Maximize2, Navigation, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Property } from "@shared/schema";
import { SiWhatsapp } from "react-icons/si";

interface PropertyCardProps {
  property: Property;
}

const statusColors = {
  "متاح": "bg-chart-3 text-white",
  "محجوز": "bg-chart-2 text-accent-foreground", 
  "مباع": "bg-muted text-muted-foreground"
};

export function PropertyCard({ property }: PropertyCardProps) {
  const whatsappMessage = `مرحباً، أرغب في الاستفسار عن ${property.title}`;
  const whatsappUrl = `https://api.whatsapp.com/send/?phone=966552228120&text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 group" data-testid={`card-property-${property.id}`}>
      <Link href={`/property/${property.id}`} data-testid={`link-property-${property.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img 
            src={property.image} 
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-testid={`img-property-${property.id}`}
          />
          <div className="absolute top-3 right-3">
            <Badge className={statusColors[property.status as keyof typeof statusColors]} data-testid={`badge-status-${property.id}`}>
              {property.status}
            </Badge>
          </div>
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="backdrop-blur-sm bg-background/80" data-testid={`badge-type-${property.id}`}>
              {property.type}
            </Badge>
          </div>
        </div>
      </Link>

      <div className="p-6 space-y-4">
        <Link href={`/property/${property.id}`} data-testid={`link-title-${property.id}`}>
          <h3 className="text-xl font-bold text-foreground line-clamp-2 hover:text-primary transition-colors" data-testid={`text-title-${property.id}`}>
            {property.title}
          </h3>
        </Link>

        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span className="text-sm" data-testid={`text-location-${property.id}`}>{property.location}</span>
        </div>

        <div className="grid grid-cols-3 gap-3 py-3 border-y border-border">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
              <Maximize2 className="h-4 w-4" />
            </div>
            <p className="text-sm font-semibold" data-testid={`text-area-${property.id}`}>{property.area} م²</p>
            <p className="text-xs text-muted-foreground">المساحة</p>
          </div>
          
          <div className="text-center border-x border-border">
            <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
              <Navigation className="h-4 w-4" />
            </div>
            <p className="text-sm font-semibold" data-testid={`text-facing-${property.id}`}>{property.facing}</p>
            <p className="text-xs text-muted-foreground">الواجهة</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
              <DollarSign className="h-4 w-4" />
            </div>
            <p className="text-sm font-semibold" data-testid={`text-street-${property.id}`}>{property.street}م</p>
            <p className="text-xs text-muted-foreground">الشارع</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-2xl font-bold text-primary" data-testid={`text-price-${property.id}`}>
              {property.price.toLocaleString('ar-SA')} <span className="text-lg">ر.س</span>
            </p>
          </div>
          
          <Button 
            size="icon"
            variant="default"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-white"
            asChild
            data-testid={`button-whatsapp-${property.id}`}
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <SiWhatsapp className="h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>
    </Card>
  );
}
