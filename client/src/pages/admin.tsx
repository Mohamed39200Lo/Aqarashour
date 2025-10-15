import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Plus, Pencil, Trash2, ArrowRight, Building2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Property } from "@shared/schema";
import { AdminPropertyForm } from "@/components/admin-property-form";
import { ThemeToggle } from "@/components/theme-toggle";

const statusColors = {
  "متاح": "bg-chart-3 text-white",
  "محجوز": "bg-chart-2 text-accent-foreground",
  "مباع": "bg-muted text-muted-foreground"
};

const ADMIN_CODE = "777222";
const AUTH_KEY = "admin_authenticated";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authCode, setAuthCode] = useState("");
  const [authError, setAuthError] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  // Check authentication on mount
  useEffect(() => {
    const stored = localStorage.getItem(AUTH_KEY);
    if (stored === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (authCode === ADMIN_CODE) {
      setIsAuthenticated(true);
      localStorage.setItem(AUTH_KEY, "true");
      setAuthError(false);
      toast({
        title: "تم تسجيل الدخول بنجاح",
        description: "مرحباً بك في لوحة التحكم",
      });
    } else {
      setAuthError(true);
      toast({
        title: "خطأ",
        description: "رمز الدخول غير صحيح",
        variant: "destructive",
      });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_KEY);
    toast({
      title: "تم تسجيل الخروج",
      description: "تم تسجيل الخروج بنجاح",
    });
  };

  const { data: properties = [], isLoading } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/properties/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ predicate: (query) => 
        query.queryKey.some(key => key?.toString().startsWith('/api/properties')) 
      });
      toast({
        title: "تم الحذف بنجاح",
        description: "تم حذف العقار بنجاح",
      });
      setDeleteId(null);
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حذف العقار",
        variant: "destructive",
      });
    },
  });

  const handleEdit = (property: Property) => {
    setEditingProperty(property);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingProperty(null);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingProperty(null);
  };

  // Show login dialog if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8">
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Lock className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="text-2xl font-bold mb-2">لوحة التحكم</h1>
            <p className="text-muted-foreground">أدخل رمز الدخول للوصول إلى لوحة التحكم</p>
          </div>
          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <Input
                type="password"
                placeholder="رمز الدخول"
                value={authCode}
                onChange={(e) => {
                  setAuthCode(e.target.value);
                  setAuthError(false);
                }}
                className={authError ? "border-destructive" : ""}
                data-testid="input-auth-code"
                autoFocus
              />
              {authError && (
                <p className="text-sm text-destructive mt-2">رمز الدخول غير صحيح</p>
              )}
            </div>
            <Button type="submit" className="w-full" data-testid="button-login">
              دخول
            </Button>
            <Link href="/">
              <Button variant="outline" className="w-full" data-testid="button-back-home">
                العودة للرئيسية
              </Button>
            </Link>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" data-testid="button-back">
                  <ArrowRight className="ml-2 h-5 w-5" />
                  الرئيسية
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <Building2 className="h-6 w-6" />
                <h1 className="text-xl font-bold">لوحة التحكم</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleLogout} data-testid="button-logout">
                تسجيل الخروج
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">إجمالي العقارات</p>
            <p className="text-3xl font-bold" data-testid="text-total-properties">{properties.length}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">العقارات المتاحة</p>
            <p className="text-3xl font-bold text-chart-3" data-testid="text-available-properties">
              {properties.filter(p => p.status === "متاح").length}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">العقارات المباعة</p>
            <p className="text-3xl font-bold text-muted-foreground" data-testid="text-sold-properties">
              {properties.filter(p => p.status === "مباع").length}
            </p>
          </Card>
        </div>

        {/* Add Button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">العقارات</h2>
          <Button onClick={handleAddNew} data-testid="button-add-property">
            <Plus className="ml-2 h-5 w-5" />
            إضافة عقار جديد
          </Button>
        </div>

        {/* Properties Table */}
        <Card>
          {isLoading ? (
            <div className="p-12 text-center">
              <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-muted-foreground">جاري التحميل...</p>
            </div>
          ) : properties.length === 0 ? (
            <div className="p-12 text-center">
              <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">لا توجد عقارات</h3>
              <p className="text-muted-foreground mb-4">ابدأ بإضافة عقار جديد</p>
              <Button onClick={handleAddNew} data-testid="button-add-first">
                <Plus className="ml-2 h-5 w-5" />
                إضافة عقار
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">الصورة</TableHead>
                  <TableHead className="text-right">العنوان</TableHead>
                  <TableHead className="text-right">الموقع</TableHead>
                  <TableHead className="text-right">المساحة</TableHead>
                  <TableHead className="text-right">السعر</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {properties.map((property) => (
                  <TableRow key={property.id} data-testid={`row-property-${property.id}`}>
                    <TableCell>
                      <img 
                        src={property.image} 
                        alt={property.title}
                        className="h-12 w-16 object-cover rounded"
                        data-testid={`img-property-${property.id}`}
                      />
                    </TableCell>
                    <TableCell className="font-medium" data-testid={`text-title-${property.id}`}>
                      {property.title}
                    </TableCell>
                    <TableCell data-testid={`text-location-${property.id}`}>{property.location}</TableCell>
                    <TableCell data-testid={`text-area-${property.id}`}>{property.area} م²</TableCell>
                    <TableCell data-testid={`text-price-${property.id}`}>
                      {property.price.toLocaleString('ar-SA')} ر.س
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[property.status as keyof typeof statusColors]} data-testid={`badge-status-${property.id}`}>
                        {property.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(property)}
                          data-testid={`button-edit-${property.id}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteId(property.id)}
                          data-testid={`button-delete-${property.id}`}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>

      {/* Form Dialog */}
      {isFormOpen && (
        <AdminPropertyForm
          property={editingProperty}
          onClose={handleFormClose}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>هل أنت متأكد؟</AlertDialogTitle>
            <AlertDialogDescription>
              هذا الإجراء لا يمكن التراجع عنه. سيتم حذف العقار نهائياً.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">إلغاء</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && deleteMutation.mutate(deleteId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-testid="button-confirm-delete"
            >
              حذف
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
