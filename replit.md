# موقع عقاري - فرص عقارية

## نظرة عامة
موقع عقاري عربي متكامل لعرض العقارات والأراضي في مخطط الخير بالرياض. يوفر واجهة مستخدم جميلة مع دعم RTL كامل ولوحة تحكم سهلة لإدارة العقارات.

## المميزات الرئيسية

### واجهة المستخدم
- ✅ دعم كامل للغة العربية مع RTL
- ✅ تصميم عصري متجاوب (Mobile-First)
- ✅ وضع فاتح ووضع داكن
- ✅ Hero Section مع إحصائيات
- ✅ نظام فلترة متقدم (المساحة، السعر، الموقع، الواجهة، الحالة)
- ✅ بطاقات عقارات احترافية مع صور
- ✅ صفحة تفاصيل كاملة لكل عقار
- ✅ أزرار تواصل سريع (واتساب، اتصال مباشر)
- ✅ روابط مواقع التواصل الاجتماعي

### لوحة التحكم
- ✅ قائمة كاملة بجميع العقارات
- ✅ إضافة عقار جديد
- ✅ تعديل العقارات الموجودة
- ✅ حذف العقارات
- ✅ رفع الصور (Base64 أو URL)
- ✅ إدارة حالة العقار (متاح، محجوز، مباع)
- ✅ إحصائيات سريعة

### التقنيات المستخدمة

#### Frontend
- React + TypeScript
- Wouter (Routing)
- TanStack Query (Data fetching & caching)
- React Hook Form + Zod (Forms & Validation)
- Shadcn UI + Tailwind CSS (UI Components)
- Lucide React (Icons)
- خطوط عربية: Tajawal و Cairo

#### Backend
- Express.js
- TypeScript
- In-Memory Storage (MemStorage)
- Zod Validation

## هيكل المشروع

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/              # مكونات Shadcn UI
│   │   │   ├── theme-provider.tsx
│   │   │   ├── theme-toggle.tsx
│   │   │   ├── property-card.tsx
│   │   │   ├── property-filters.tsx
│   │   │   └── admin-property-form.tsx
│   │   ├── pages/
│   │   │   ├── home.tsx         # الصفحة الرئيسية
│   │   │   ├── property-details.tsx
│   │   │   └── admin.tsx        # لوحة التحكم
│   │   └── App.tsx
│   └── index.html
├── server/
│   ├── routes.ts                # API Routes
│   └── storage.ts               # Storage Layer
├── shared/
│   └── schema.ts                # مشتركة بين Frontend و Backend
└── design_guidelines.md         # دليل التصميم

```

## API Endpoints

### Properties
- `GET /api/properties` - جلب جميع العقارات (مع فلترة اختيارية)
- `GET /api/properties/:id` - جلب عقار محدد
- `POST /api/properties` - إضافة عقار جديد
- `PUT /api/properties/:id` - تحديث عقار
- `DELETE /api/properties/:id` - حذف عقار

### معاملات الفلترة (Query Parameters)
- `minArea`, `maxArea` - نطاق المساحة
- `minPrice`, `maxPrice` - نطاق السعر
- `location` - الموقع
- `facing` - الواجهة (شرقي، غربي، شمالي، جنوبي)
- `status` - الحالة (متاح، محجوز، مباع)
- `type` - نوع العقار (أرض، دور، فيلا، شقة)
- `sortBy` - الترتيب (price_asc, price_desc, area_asc, area_desc)

## نموذج البيانات (Property Schema)

```typescript
{
  id: string;
  title: string;
  description: string;
  area: number;          // المساحة بالمتر المربع
  price: number;         // السعر بالريال السعودي
  street: number;        // عرض الشارع بالمتر
  facing: string;        // الواجهة
  location: string;      // الموقع/المخطط
  status: string;        // متاح | محجوز | مباع
  image: string;         // رابط الصورة أو Base64
  type: string;          // أرض | دور | فيلا | شقة
}
```

## التصميم والألوان

### الألوان الرئيسية
- Primary: Blue (#212 90% 45%) - الثقة والاحترافية
- Accent: Gold (#35 85% 55%) - الفخامة والقيمة
- Success: Green (#145 65% 45%) - للعقارات المتاحة

### الخطوط
- Tajawal: الخط الرئيسي (400, 500, 700)
- Cairo: خط ثانوي (400, 600, 700)

## البيانات التجريبية
يحتوي التطبيق على 8 عقارات تجريبية تشمل:
- أراضي في مخططات مختلفة
- أدوار للبيع
- فيلا فاخرة
- أرض تجارية

## التشغيل

يتم تشغيل التطبيق تلقائياً عبر:
```bash
npm run dev
```

التطبيق يعمل على المنفذ 5000 ويدمج Frontend و Backend معاً.

## ملاحظات مهمة

### RTL Support
- جميع الواجهات تدعم الاتجاه من اليمين لليسار
- الخطوط العربية محسّنة للقراءة
- التصميم متجاوب على جميع الأجهزة

### التخزين
- يستخدم In-Memory Storage
- البيانات تُفقد عند إعادة تشغيل السيرفر
- مثالي للتطوير والعرض التوضيحي

### رفع الصور
- يدعم Base64 encoding
- يدعم روابط الصور المباشرة (URLs)
- معاينة مباشرة قبل الحفظ

## التطوير المستقبلي
- [ ] قاعدة بيانات دائمة (PostgreSQL)
- [ ] نظام مصادقة للمسؤولين
- [ ] تحميل صور متعدد
- [ ] خرائط تفاعلية
- [ ] نظام بحث نصي متقدم
- [ ] تقارير وإحصائيات
- [ ] تصدير البيانات (PDF/Excel)
- [ ] إشعارات عبر واتساب
