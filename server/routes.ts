import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPropertySchema, propertyFiltersSchema } from "@shared/schema";
import { ZodError } from "zod";

const ADMIN_CODE = "777222";

// Middleware to verify admin access
function verifyAdminAuth(req: Request, res: Response, next: NextFunction) {
  const authCode = req.headers['x-admin-code'] as string;
  
  if (!authCode || authCode !== ADMIN_CODE) {
    return res.status(401).json({ error: "Unauthorized: Invalid admin code" });
  }
  
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all properties with optional filters
  app.get("/api/properties", async (req, res) => {
    try {
      const filters = propertyFiltersSchema.parse({
        minArea: req.query.minArea ? Number(req.query.minArea) : undefined,
        maxArea: req.query.maxArea ? Number(req.query.maxArea) : undefined,
        minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
        maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
        location: req.query.location as string | undefined,
        facing: req.query.facing as string | undefined,
        region: req.query.region as string | undefined,
        neighborhood: req.query.neighborhood as string | undefined,
        type: req.query.type as string | undefined,
        sortBy: req.query.sortBy as any,
      });

      const properties = await storage.getAllProperties(filters);
      res.json(properties);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ error: "Invalid filters", details: error.errors });
      } else {
        res.status(500).json({ error: "Internal server error" });
      }
    }
  });

  // Get property by ID
  app.get("/api/properties/:id", async (req, res) => {
    try {
      const property = await storage.getPropertyById(req.params.id);
      if (!property) {
        return res.status(404).json({ error: "Property not found" });
      }
      res.json(property);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Create new property (protected)
  app.post("/api/properties", verifyAdminAuth, async (req, res) => {
    try {
      const validatedData = insertPropertySchema.parse(req.body);
      const property = await storage.createProperty(validatedData);
      res.status(201).json(property);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ error: "Invalid property data", details: error.errors });
      } else {
        res.status(500).json({ error: "Internal server error" });
      }
    }
  });

  // Update property (protected)
  app.put("/api/properties/:id", verifyAdminAuth, async (req, res) => {
    try {
      const validatedData = insertPropertySchema.partial().parse(req.body);
      const property = await storage.updateProperty(req.params.id, validatedData);
      
      if (!property) {
        return res.status(404).json({ error: "Property not found" });
      }
      
      res.json(property);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ error: "Invalid property data", details: error.errors });
      } else {
        res.status(500).json({ error: "Internal server error" });
      }
    }
  });

  // Delete property (protected)
  app.delete("/api/properties/:id", verifyAdminAuth, async (req, res) => {
    try {
      const success = await storage.deleteProperty(req.params.id);
      
      if (!success) {
        return res.status(404).json({ error: "Property not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
