import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Property schema - العقارات
export const properties = pgTable("properties", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  area: integer("area").notNull(), // المساحة بالمتر المربع
  price: integer("price").notNull(), // السعر بالريال
  street: integer("street").notNull(), // عرض الشارع بالمتر
  facing: text("facing").notNull(), // الواجهة: شرقي، غربي، شمالي، جنوبي
  location: text("location").notNull(), // الموقع/المخطط
  status: text("status").notNull().default("متاح"), // متاح، محجوز، مباع
  image: text("image").notNull(), // رابط الصورة
  type: text("type").notNull(), // أرض، دور، فيلا، شقة
});

export const insertPropertySchema = createInsertSchema(properties).omit({
  id: true,
});

export const updatePropertySchema = createInsertSchema(properties).omit({
  id: true,
}).partial();

export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type UpdateProperty = z.infer<typeof updatePropertySchema>;
export type Property = typeof properties.$inferSelect;

// Filter schema for query params
export const propertyFiltersSchema = z.object({
  minArea: z.number().optional(),
  maxArea: z.number().optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
  location: z.string().optional(),
  facing: z.string().optional(),
  status: z.string().optional(),
  type: z.string().optional(),
  sortBy: z.enum(["price_asc", "price_desc", "area_asc", "area_desc"]).optional(),
});

export type PropertyFilters = z.infer<typeof propertyFiltersSchema>;
