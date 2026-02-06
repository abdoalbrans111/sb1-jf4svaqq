# 🇪🇬 محلل الرقم القومي المصري - النسخة الاحترافية

## 📋 نظرة عامة

تم تحويل الكود من JavaScript إلى TypeScript احترافي مع تقسيمه إلى وحدات منفصلة وإضافة نظام validation قوي جداً ومتقدم.

## 🏗️ هيكل المشروع

```
egyptian-national-id-parser/
│
├── 📁 types/              # تعريفات الأنواع (Type Definitions)
│   └── index.ts          # جميع الـ interfaces والـ types
│
├── 📁 constants/          # الثوابت والإعدادات
│   └── index.ts          # المحافظات، الأبراج، أكواد الأخطاء
│
├── 📁 validation/         # نظام التحقق المتقدم
│   └── index.ts          # جميع دوال التحقق + NationalIDValidationError
│
├── 📁 extractor/          # استخراج البيانات
│   └── index.ts          # دالة getDataFromId()
│
├── 📁 utils/              # الدوال المساعدة
│   └── index.ts          # دوال التنسيق والحسابات
│
├── 📁 parser/             # المحلل الرئيسي
│   └── index.ts          # NationalIDParser class
│
├── 📁 ui/                 # واجهة الكونسول
│   └── index.ts          # دوال العرض render()
│
├── 📄 index.ts            # ملف التصدير الرئيسي
├── 📄 main.ts             # نقطة البداية للتنفيذ
├── 📄 examples.ts         # أمثلة الاستخدام
├── 📄 package.json        # إعدادات NPM
├── 📄 tsconfig.json       # إعدادات TypeScript
└── 📄 README.md           # التوثيق
```

## ✨ المزايا الرئيسية

### 1. نظام Validation قوي جداً ومتقدم

تم تنفيذ نظام تحقق متعدد المراحل:

#### المرحلة 1: التحقق من المدخلات (Input Validation)
```typescript
✅ التحقق من null/undefined
✅ التحقق من نوع البيانات (string)
✅ التحقق من عدم الفراغ
✅ التحقق من الطول (14 رقم بالضبط)
✅ التحقق من الأرقام فقط
```

#### المرحلة 2: التحقق من التنسيق (Format Validation)
```typescript
✅ كود القرن (2 أو 3 فقط)
✅ الشهر (01-12)
✅ اليوم (01-31)
✅ كود المحافظة (مقارنة بقاعدة البيانات)
✅ الرقم التسلسلي (لا يمكن أن يكون 000)
```

#### المرحلة 3: التحقق من التاريخ (Date Validation)
```typescript
✅ التحقق من واقعية التاريخ (لا يوجد 30 فبراير، 31 أبريل، إلخ)
✅ التحقق من عدم كون التاريخ في المستقبل
✅ التحقق من نطاق السنة المعقول
✅ التحقق من العمر المعقول
```

### 2. نظام أكواد الأخطاء المتقدم

جميع الأخطاء تحتوي على:
- **Code**: كود الخطأ (مثل ERR_1001)
- **Message**: رسالة تفصيلية بالإنجليزية
- **Field**: الحقل الذي فشل فيه التحقق
- **Value**: القيمة التي تسببت في الخطأ

```typescript
{
  code: 'ERR_3005',
  message: 'Invalid date: month/day combination does not exist (02/30)',
  field: 'date',
  value: { month: 2, day: 30 }
}
```

#### تصنيف أكواد الأخطاء:
- **ERR_1xxx**: أخطاء المدخلات
- **ERR_2xxx**: أخطاء التنسيق
- **ERR_3xxx**: أخطاء التاريخ
- **ERR_4xxx**: أخطاء منطقية

## 🔄 سير العمل (Workflow)

```
المستخدم يدخل الرقم القومي
        ↓
    getDataFromId()
        ↓
 validateNationalID()
    (تحقق شامل ودقيق)
        ↓
   ExtractedIDData
        ↓
NationalIDParser.parse()
        ↓
  ParsedNationalID
        ↓
    render()
        ↓
   عرض النتائج
```

## 📖 طرق الاستخدام

### الطريقة 1: Parse مع رمي الأخطاء (Throwing)

```typescript
import { NationalIDParser } from './parser';

try {
  const result = NationalIDParser.parse('29901011201156');
  console.log(result.birth.age); // 27
} catch (error) {
  console.error(error.message);
}
```

### الطريقة 2: Safe Parse (موصى بها)

```typescript
import { NationalIDParser } from './parser';

const result = NationalIDParser.safeParse('29901011201156');

if (result.success) {
  console.log('✅ الرقم صحيح');
  console.log(result.data.governorate.ar); // القاهرة
} else {
  console.log('❌ الرقم خاطئ');
  console.log(result.error.code);    // ERR_XXXX
  console.log(result.error.message); // تفاصيل الخطأ
}
```

### الطريقة 3: استخدام getDataFromId فقط

```typescript
import { getDataFromId } from './extractor';

try {
  const data = getDataFromId('29901011201156');
  console.log(data.birthDate);      // Date object
  console.log(data.governorateCode); // "01"
} catch (error) {
  console.error(error);
}
```

### الطريقة 4: عرض النتائج في الكونسول

```typescript
import { NationalIDParser } from './parser';
import { render } from './ui';

const result = NationalIDParser.safeParse('29901011201156');
render(result);
```

## 🔍 أمثلة على التحقق

### مثال 1: رقم فارغ
```typescript
Input: ""
Error: ERR_1001 - National ID input cannot be empty
```

### مثال 2: طول خاطئ
```typescript
Input: "123"
Error: ERR_1004 - National ID must be exactly 14 digits, received 3
```

### مثال 3: أحرف غير رقمية
```typescript
Input: "abc1234567890"
Error: ERR_1005 - National ID must contain only numeric digits
```

### مثال 4: كود قرن خاطئ
```typescript
Input: "19901011201156"
Error: ERR_2002 - Invalid century code '1'
```

### مثال 5: شهر خاطئ
```typescript
Input: "29913011201156"
Error: ERR_2003 - Invalid month '13'
```

### مثال 6: تاريخ مستحيل
```typescript
Input: "29902301201156" (30 فبراير)
Error: ERR_3005 - Invalid date: month/day combination does not exist (02/30)
```

### مثال 7: كود محافظة خاطئ
```typescript
Input: "29999011201156"
Error: ERR_2005 - Invalid governorate code '99'
```

## 📊 البيانات المستخرجة

عند نجاح التحليل، يتم إرجاع كائن كامل يحتوي على:

```typescript
{
  nationalId: "29901011201156",
  
  birth: {
    date: "01/01/1999",           // التاريخ المنسق
    year: 1999,                   // السنة
    month: "01",                  // الشهر
    day: "01",                    // اليوم
    dayName: "Friday",            // اسم اليوم
    age: 27,                      // العمر
    daysToNextBirthday: 329,      // أيام حتى عيد الميلاد
    isAdult: true,                // بالغ؟
    zodiac: {                     // البرج
      name: "Capricorn",
      ar: "الجدي",
      icon: "♑"
    },
    generation: "Millennial"      // الجيل
  },
  
  gender: {
    en: "Male",
    ar: "ذكر"
  },
  
  governorate: {
    code: "01",
    en: "Cairo",
    ar: "القاهرة",
    region: "greater_cairo"
  },
  
  region: {
    en: "Greater Cairo",
    ar: "القاهرة الكبرى",
    isGreaterCairo: true,
    isDelta: false,
    isUpperEgypt: false,
    isLowerEgypt: false,
    isCoastal: false,
    isSinai: false,
    isAbroad: false
  },
  
  card: {
    estimatedIssue: "01/01/2015",
    estimatedExpiry: "01/01/2022",
    isExpired: true,
    isValid: false
  },
  
  meta: {
    serial: "115",
    checkDigit: "6",
    century: "1900s"
  },
  
  formatting: {
    dashed: "2-990101-1201156",
    spaced: "2 990101 1201156"
  }
}
```

## 🚀 التشغيل

### 1. تثبيت المكتبات
```bash
npm install
```

### 2. تشغيل البرنامج
```bash
npm start
```

### 3. تجميع TypeScript
```bash
npm run build
```

### 4. تشغيل الأمثلة
```bash
npx ts-node examples.ts
```

## 💡 ملاحظات مهمة

### 1. getDataFromId() هي المسئولة عن الاستخراج
- تستقبل الرقم القومي
- تنادي `validateNationalID()` للتحقق
- تعيد البيانات المستخرجة إذا كان الرقم صحيحاً

### 2. validateNationalID() هي المسئولة عن التحقق
- تفحص كل شيء بدقة متناهية
- ترمي `NationalIDValidationError` عند وجود خطأ
- تعيد `ExtractedIDData` إذا كان كل شيء صحيحاً

### 3. NationalIDParser يجمع كل شيء
- يستخدم `getDataFromId()` للحصول على البيانات
- يبني الكائن النهائي الكامل
- يوفر طريقتين: `parse()` و `safeParse()`

### 4. نفس الـ UI الأصلي
- دالة `render()` تعطي نفس الناتج بالضبط
- نفس التنسيق
- نفس المعلومات المعروضة

## 🎯 الفروقات عن النسخة الأصلية

### ✅ المزايا الجديدة

1. **TypeScript بالكامل** - Type safety كاملة
2. **Validation قوية جداً** - تفحص كل شيء بدقة
3. **Error handling محترف** - أكواد أخطاء منظمة
4. **Modular architecture** - كل وحدة في ملف منفصل
5. **getDataFromId()** - دالة مخصصة للاستخراج
6. **Safe methods** - طرق آمنة لا ترمي أخطاء
7. **توثيق كامل** - JSDoc comments في كل مكان

### 🔄 نفس النتيجة النهائية

- ✅ نفس بيانات الإخراج
- ✅ نفس console UI
- ✅ نفس المعلومات المستخرجة
- ✅ تحسينات في الجودة والاحترافية

## 📝 خلاصة

تم تحويل الكود بنجاح إلى:
- ✅ TypeScript احترافي
- ✅ مقسم إلى ملفات منفصلة
- ✅ Validation قوية جداً ومتقدمة
- ✅ getDataFromId() للاستخراج
- ✅ validateNationalID() للتحقق
- ✅ Error codes وmessages احترافية
- ✅ نفس النتيجة النهائية للـ UI والبيانات
