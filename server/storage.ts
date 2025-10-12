import { type Property, type InsertProperty, type PropertyFilters } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Properties CRUD
  getAllProperties(filters?: PropertyFilters): Promise<Property[]>;
  getPropertyById(id: string): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  updateProperty(id: string, property: Partial<InsertProperty>): Promise<Property | undefined>;
  deleteProperty(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private properties: Map<string, Property>;

  constructor() {
    this.properties = new Map();
    this.seedData();
  }

  private seedData() {
    // Add sample properties
    const sampleProperties: InsertProperty[] = [
      {
        title: "للبيع أرض 288 متر في مخطط الخير الأمراء 3537",
        description: "أرض سكنية مميزة في موقع استراتيجي بمخطط الخير، قريبة من جميع الخدمات والمرافق الحيوية. الأرض منظمة ومستوية وجاهزة للبناء.",
        area: 288,
        price: 550000,
        street: 20,
        facing: "شرقي",
        location: "مخطط الخير 3537",
        status: "متاح",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
        type: "أرض",
      },
      {
        title: "دور أول للبيع في حي الخير - شمال الرياض",
        description: "دور أول ممتاز في موقع راقي، يتميز بالتصميم العصري والمساحات الواسعة. قريب من المدارس والمستشفيات ومراكز التسوق.",
        area: 141,
        price: 750000,
        street: 20,
        facing: "شرقي",
        location: "حي الخير",
        status: "متاح",
        image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
        type: "دور",
      },
      {
        title: "للبيع أرض 375 متر في مخطط الخير الأمراء 3540",
        description: "فرصة استثمارية مميزة، أرض بمساحة ممتازة في مخطط معتمد ومنظم. موقع حيوي قريب من الطرق الرئيسية.",
        area: 375,
        price: 680000,
        street: 20,
        facing: "جنوبي",
        location: "مخطط الخير 3540",
        status: "متاح",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",
        type: "أرض",
      },
      {
        title: "دور ثاني للبيع في حي الخير - شمال الرياض",
        description: "دور ثاني بمواصفات عالية، يوفر إطلالة رائعة وتهوية ممتازة. تشطيبات فاخرة ومساحات مريحة.",
        area: 64,
        price: 550000,
        street: 20,
        facing: "شرقي",
        location: "حي الخير",
        status: "محجوز",
        image: "https://images.unsplash.com/photo-1593604340846-4fbe9763a8f3?w=800",
        type: "دور",
      },
      {
        title: "للبيع أرض 390 متر في مخطط الخير الأمراء 3538",
        description: "أرض ممتازة بموقع مثالي، مناسبة لبناء فيلا سكنية فاخرة. المخطط منظم ومعتمد من الجهات المختصة.",
        area: 390,
        price: 700000,
        street: 20,
        facing: "غربي",
        location: "مخطط الخير 3538",
        status: "متاح",
        image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800",
        type: "أرض",
      },
      {
        title: "دور أرضي للبيع في حي الخير - شمال الرياض",
        description: "دور أرضي واسع مع حديقة خاصة، مثالي للعائلات الكبيرة. يتميز بالخصوصية والراحة التامة.",
        area: 132,
        price: 850000,
        street: 20,
        facing: "شرقي",
        location: "حي الخير",
        status: "متاح",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
        type: "دور",
      },
      {
        title: "فيلا فاخرة للبيع في مخطط الخير",
        description: "فيلا راقية بتصميم معماري حديث، تشطيبات سوبر ديلوكس، 5 غرف نوم ماستر، مجلس رجال ونساء، صالة واسعة مع حديقة.",
        area: 450,
        price: 1950000,
        street: 30,
        facing: "شمالي",
        location: "مخطط الخير",
        status: "متاح",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
        type: "فيلا",
      },
      {
        title: "أرض تجارية مميزة على شارع رئيسي",
        description: "أرض تجارية على شارع رئيسي بموقع استراتيجي، مثالية للاستثمار التجاري أو بناء مجمع تجاري.",
        area: 800,
        price: 3200000,
        street: 60,
        facing: "شمالي",
        location: "مخطط الخير التجاري",
        status: "متاح",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
        type: "أرض",
      },
    ];

    sampleProperties.forEach((prop) => {
      const id = randomUUID();
      this.properties.set(id, { ...prop, id });
    });
  }

  async getAllProperties(filters?: PropertyFilters): Promise<Property[]> {
    let properties = Array.from(this.properties.values());

    if (filters) {
      // Filter by area
      if (filters.minArea !== undefined) {
        properties = properties.filter(p => p.area >= filters.minArea!);
      }
      if (filters.maxArea !== undefined) {
        properties = properties.filter(p => p.area <= filters.maxArea!);
      }

      // Filter by price
      if (filters.minPrice !== undefined) {
        properties = properties.filter(p => p.price >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        properties = properties.filter(p => p.price <= filters.maxPrice!);
      }

      // Filter by location
      if (filters.location && filters.location !== "all") {
        properties = properties.filter(p => p.location === filters.location);
      }

      // Filter by facing
      if (filters.facing && filters.facing !== "all") {
        properties = properties.filter(p => p.facing === filters.facing);
      }

      // Filter by status
      if (filters.status && filters.status !== "all") {
        properties = properties.filter(p => p.status === filters.status);
      }

      // Filter by type
      if (filters.type && filters.type !== "all") {
        properties = properties.filter(p => p.type === filters.type);
      }

      // Sort
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case "price_asc":
            properties.sort((a, b) => a.price - b.price);
            break;
          case "price_desc":
            properties.sort((a, b) => b.price - a.price);
            break;
          case "area_asc":
            properties.sort((a, b) => a.area - b.area);
            break;
          case "area_desc":
            properties.sort((a, b) => b.area - a.area);
            break;
        }
      }
    }

    return properties;
  }

  async getPropertyById(id: string): Promise<Property | undefined> {
    return this.properties.get(id);
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    const id = randomUUID();
    const property: Property = { ...insertProperty, id };
    this.properties.set(id, property);
    return property;
  }

  async updateProperty(id: string, updateData: Partial<InsertProperty>): Promise<Property | undefined> {
    const property = this.properties.get(id);
    if (!property) return undefined;

    const updatedProperty = { ...property, ...updateData };
    this.properties.set(id, updatedProperty);
    return updatedProperty;
  }

  async deleteProperty(id: string): Promise<boolean> {
    return this.properties.delete(id);
  }
}

export const storage = new MemStorage();
