import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { X, Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { insertPropertySchema, type Property, type InsertProperty, neighborhoodsByRegion } from "@shared/schema";
import { useState, useEffect } from "react";

interface AdminPropertyFormProps {
  property: Property | null;
  onClose: () => void;
}

export function AdminPropertyForm({ property, onClose }: AdminPropertyFormProps) {
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string>(property?.image || "");
  const [selectedRegion, setSelectedRegion] = useState<string>(property?.region || "");

  const form = useForm<InsertProperty>({
    resolver: zodResolver(insertPropertySchema),
    defaultValues: property || {
      title: "",
      description: "",
      area: undefined as any,
      price: undefined as any,
      street: undefined as any,
      facing: "شرقي",
      location: "",
      region: "",
      neighborhood: "",
      status: "متاح",
      image: "",
      type: "أرض",
    },
  });

  // Get available neighborhoods based on selected region
  const availableNeighborhoods = selectedRegion && selectedRegion !== "" 
    ? neighborhoodsByRegion[selectedRegion] || []
    : [];

  // Watch region field changes
  const watchRegion = form.watch("region");
  
  useEffect(() => {
    if (watchRegion && watchRegion !== selectedRegion) {
      setSelectedRegion(watchRegion);
      // Reset neighborhood when region changes
      if (!property) {
        form.setValue("neighborhood", "");
      }
    }
  }, [watchRegion, selectedRegion, form, property]);

  const createMutation = useMutation({
    mutationFn: (data: InsertProperty) => apiRequest("POST", "/api/properties", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ predicate: (query) => 
        query.queryKey.some(key => key?.toString().startsWith('/api/properties')) 
      });
      toast({
        title: "تم الإضافة بنجاح",
        description: "تم إضافة العقار بنجاح",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إضافة العقار",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: InsertProperty) => 
      apiRequest("PUT", `/api/properties/${property?.id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ predicate: (query) => 
        query.queryKey.some(key => key?.toString().startsWith('/api/properties')) 
      });
      toast({
        title: "تم التحديث بنجاح",
        description: "تم تحديث العقار بنجاح",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تحديث العقار",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertProperty) => {
    if (property) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        form.setValue("image", result);
      };
      reader.readAsDataURL(file);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-card-border rounded-md max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-card-border p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {property ? "تعديل العقار" : "إضافة عقار جديد"}
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-form">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 space-y-6">
            {/* Image Upload */}
            <div className="space-y-2">
              <FormLabel>صورة العقار</FormLabel>
              <div className="flex items-start gap-4">
                {imagePreview && (
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="h-32 w-48 object-cover rounded-md"
                    data-testid="img-preview"
                  />
                )}
                <div className="flex-1">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="cursor-pointer"
                    data-testid="input-image"
                  />
                  <p className="text-sm text-muted-foreground mt-2">
                    أو أدخل رابط الصورة مباشرة في الحقل أدناه
                  </p>
                </div>
              </div>
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        placeholder="https://example.com/image.jpg" 
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          setImagePreview(e.target.value);
                        }}
                        data-testid="input-image-url"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>عنوان العقار *</FormLabel>
                    <FormControl>
                      <Input placeholder="للبيع أرض 300 متر..." {...field} data-testid="input-title" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الموقع *</FormLabel>
                    <FormControl>
                      <Input placeholder="مخطط الخير 3537" {...field} data-testid="input-location" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="region"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>المنطقة *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-region">
                          <SelectValue placeholder="اختر المنطقة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="شمال الرياض">شمال الرياض</SelectItem>
                        <SelectItem value="جنوب الرياض">جنوب الرياض</SelectItem>
                        <SelectItem value="شرق الرياض">شرق الرياض</SelectItem>
                        <SelectItem value="غرب الرياض">غرب الرياض</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="neighborhood"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الحي *</FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                      disabled={!selectedRegion || availableNeighborhoods.length === 0}
                    >
                      <FormControl>
                        <SelectTrigger data-testid="select-neighborhood">
                          <SelectValue placeholder="اختر الحي" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {availableNeighborhoods.map((n) => (
                          <SelectItem key={n} value={n}>{n}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نوع العقار *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-type">
                          <SelectValue placeholder="اختر نوع العقار" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="أرض">أرض</SelectItem>
                        <SelectItem value="دور">دور</SelectItem>
                        <SelectItem value="فيلا">فيلا</SelectItem>
                        <SelectItem value="شقة">شقة</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="area"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>المساحة (م²) *</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        placeholder="300" 
                        {...field}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                        data-testid="input-area"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>السعر (ر.س) *</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        placeholder="750000" 
                        {...field}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                        data-testid="input-price"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="street"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>عرض الشارع (م) *</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        placeholder="20" 
                        {...field}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                        data-testid="input-street"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="facing"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الواجهة *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-facing">
                          <SelectValue placeholder="اختر الواجهة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="شرقي">شرقي</SelectItem>
                        <SelectItem value="غربي">غربي</SelectItem>
                        <SelectItem value="شمالي">شمالي</SelectItem>
                        <SelectItem value="جنوبي">جنوبي</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الحالة *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-status">
                          <SelectValue placeholder="اختر الحالة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="متاح">متاح</SelectItem>
                        <SelectItem value="محجوز">محجوز</SelectItem>
                        <SelectItem value="مباع">مباع</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الوصف *</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="أضف وصف تفصيلي للعقار..."
                      className="min-h-32 resize-none"
                      {...field}
                      data-testid="input-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-6 border-t border-border">
              <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel">
                إلغاء
              </Button>
              <Button type="submit" disabled={isPending} data-testid="button-submit">
                {isPending && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
                {property ? "تحديث" : "إضافة"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
