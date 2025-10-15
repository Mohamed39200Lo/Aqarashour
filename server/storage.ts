import { type Property, type InsertProperty, type PropertyFilters } from "@shared/schema";
import { randomUUID } from "crypto";
import { MongoClient, Db, Collection } from "mongodb";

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
    // Sample data removed - MongoDB will be the primary storage
    // No seed data needed for in-memory storage as it won't be used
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
    const property: Property = { ...insertProperty, id, status: insertProperty.status || "متاح" };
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

// MongoDB Storage Implementation
export class MongoStorage implements IStorage {
  private client: MongoClient;
  private db: Db | null = null;
  private properties: Collection<Property> | null = null;
  private isConnected: boolean = false;

  constructor() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI environment variable is not set");
    }
    
    this.client = new MongoClient(uri, {
      maxPoolSize: 10,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    this.connect();
  }

  private async connect(): Promise<void> {
    try {
      await this.client.connect();
      this.db = this.client.db("aqarashour");
      this.properties = this.db.collection<Property>("properties");
      
      // Create indexes for better performance
      await this.properties.createIndex({ region: 1, neighborhood: 1 });
      await this.properties.createIndex({ price: 1 });
      await this.properties.createIndex({ area: 1 });
      await this.properties.createIndex({ type: 1 });
      
      this.isConnected = true;
      console.log("✅ MongoDB connected successfully");
    } catch (error) {
      console.error("❌ MongoDB connection error:", error);
      this.isConnected = false;
      // Retry connection after 5 seconds
      setTimeout(() => this.connect(), 5000);
    }
  }

  private async ensureConnection(): Promise<void> {
    if (!this.isConnected || !this.properties) {
      await this.connect();
    }
  }

  async getAllProperties(filters?: PropertyFilters): Promise<Property[]> {
    await this.ensureConnection();
    if (!this.properties) return [];

    try {
      const query: any = {};

      // Build query filters
      if (filters) {
        if (filters.minArea !== undefined || filters.maxArea !== undefined) {
          query.area = {};
          if (filters.minArea !== undefined) query.area.$gte = filters.minArea;
          if (filters.maxArea !== undefined) query.area.$lte = filters.maxArea;
        }

        if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
          query.price = {};
          if (filters.minPrice !== undefined) query.price.$gte = filters.minPrice;
          if (filters.maxPrice !== undefined) query.price.$lte = filters.maxPrice;
        }

        if (filters.location && filters.location !== "all") {
          query.location = filters.location;
        }

        if (filters.facing && filters.facing !== "all") {
          query.facing = filters.facing;
        }

        if (filters.region && filters.region !== "all") {
          query.region = filters.region;
        }

        if (filters.neighborhood && filters.neighborhood !== "all") {
          query.neighborhood = filters.neighborhood;
        }

        if (filters.type && filters.type !== "all") {
          query.type = filters.type;
        }
      }

      // Build sort options
      let sortOptions: any = {};
      if (filters?.sortBy) {
        switch (filters.sortBy) {
          case "price_asc":
            sortOptions = { price: 1 };
            break;
          case "price_desc":
            sortOptions = { price: -1 };
            break;
          case "area_asc":
            sortOptions = { area: 1 };
            break;
          case "area_desc":
            sortOptions = { area: -1 };
            break;
        }
      }

      const properties = await this.properties
        .find(query)
        .sort(sortOptions)
        .toArray();

      return properties.map(({ _id, ...property }) => property as Property);
    } catch (error) {
      console.error("Error fetching properties:", error);
      return [];
    }
  }

  async getPropertyById(id: string): Promise<Property | undefined> {
    await this.ensureConnection();
    if (!this.properties) return undefined;

    try {
      const property = await this.properties.findOne({ id });
      if (!property) return undefined;
      const { _id, ...propertyData } = property;
      return propertyData as Property;
    } catch (error) {
      console.error("Error fetching property by ID:", error);
      return undefined;
    }
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    await this.ensureConnection();
    if (!this.properties) throw new Error("Database not connected");

    try {
      const id = randomUUID();
      const property: Property = { ...insertProperty, id, status: insertProperty.status || "متاح" };
      await this.properties.insertOne(property as any);
      return property;
    } catch (error) {
      console.error("Error creating property:", error);
      throw error;
    }
  }

  async updateProperty(id: string, updateData: Partial<InsertProperty>): Promise<Property | undefined> {
    await this.ensureConnection();
    if (!this.properties) return undefined;

    try {
      const result = await this.properties.findOneAndUpdate(
        { id },
        { $set: updateData },
        { returnDocument: "after" }
      );

      if (!result) return undefined;
      const { _id, ...propertyData } = result;
      return propertyData as Property;
    } catch (error) {
      console.error("Error updating property:", error);
      return undefined;
    }
  }

  async deleteProperty(id: string): Promise<boolean> {
    await this.ensureConnection();
    if (!this.properties) return false;

    try {
      const result = await this.properties.deleteOne({ id });
      return result.deletedCount === 1;
    } catch (error) {
      console.error("Error deleting property:", error);
      return false;
    }
  }
}

// Use MongoDB storage
export const storage = new MongoStorage();
