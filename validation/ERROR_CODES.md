# 📋 Error Codes Reference - مرجع أكواد الأخطاء

## 🔴 1xxx - Input Validation Errors (أخطاء التحقق من المدخلات)

### ERR_1001 - EMPTY_INPUT
```
Code: ERR_1001
Message: National ID input cannot be empty or contain only whitespace
Field: nationalId
Example Input: "" or "   "
```
**الوصف بالعربية:** الرقم القومي فارغ أو يحتوي على مسافات فقط

---

### ERR_1002 - NULL_INPUT
```
Code: ERR_1002
Message: National ID input cannot be null
Field: nationalId
Example Input: null
```
**الوصف بالعربية:** الرقم القومي null

---

### ERR_1003 - INVALID_TYPE
```
Code: ERR_1003
Message: National ID must be a string, received <type>
Field: nationalId
Example Input: 12345678901234 (number), {id: "..."} (object)
```
**الوصف بالعربية:** الرقم القومي يجب أن يكون نص وليس نوع آخر

---

### ERR_1004 - INVALID_LENGTH
```
Code: ERR_1004
Message: National ID must be exactly 14 digits, received <length>
Field: nationalId
Example Input: "123" (3 digits), "123456789012345" (15 digits)
```
**الوصف بالعربية:** الرقم القومي يجب أن يكون 14 رقم بالضبط

---

### ERR_1005 - NON_NUMERIC
```
Code: ERR_1005
Message: National ID must contain only numeric digits (0-9)
Field: nationalId
Example Input: "2990101120115A", "abc1234567890"
```
**الوصف بالعربية:** الرقم القومي يجب أن يحتوي على أرقام فقط

---

## 🟠 2xxx - Format Validation Errors (أخطاء التحقق من التنسيق)

### ERR_2001 - INVALID_FORMAT
```
Code: ERR_2001
Message: National ID format is invalid. Expected: CYYMMDDGGSSSG
Field: nationalId
Example: Malformed regex pattern
```
**الوصف بالعربية:** تنسيق الرقم القومي خاطئ

---

### ERR_2002 - INVALID_CENTURY_CODE
```
Code: ERR_2002
Message: Invalid century code '<code>'. Valid codes are 2 (1900s) or 3 (2000s)
Field: centuryCode
Example Input: "19901011201156" (code: 1)
```
**الوصف بالعربية:** كود القرن خاطئ - يجب أن يكون 2 أو 3 فقط

---

### ERR_2003 - INVALID_MONTH
```
Code: ERR_2003
Message: Invalid month '<month>'. Month must be between 01 and 12
Field: month
Example Input: "29900011201156" (month: 00)
Example Input: "29913011201156" (month: 13)
```
**الوصف بالعربية:** الشهر خاطئ - يجب أن يكون من 01 إلى 12

---

### ERR_2004 - INVALID_DAY
```
Code: ERR_2004
Message: Invalid day '<day>'. Day must be between 01 and 31
Field: day
Example Input: "29901001201156" (day: 00)
Example Input: "29901321201156" (day: 32)
```
**الوصف بالعربية:** اليوم خاطئ - يجب أن يكون من 01 إلى 31

---

### ERR_2005 - INVALID_GOVERNORATE_CODE
```
Code: ERR_2005
Message: Invalid governorate code '<code>'. This code does not correspond to any Egyptian governorate
Field: governorateCode
Example Input: "29901019901156" (governorate: 99)
```
**الوصف بالعربية:** كود المحافظة غير موجود في قاعدة البيانات

**أكواد المحافظات الصحيحة:**
- 01: القاهرة
- 02: الإسكندرية
- 03: بورسعيد
- 04: السويس
- 10: الدقهلية
- 11: الشرقية
- 12: كفر الشيخ
- 13: الغربية
- 14: المنوفية
- 15: البحيرة
- 16: دمياط
- 17: الإسماعيلية
- 18: البحر الأحمر
- 19: مطروح
- 21: الجيزة
- 22: بني سويف
- 23: القليوبية
- 24: الفيوم
- 25: المنيا
- 26: أسيوط
- 27: سوهاج
- 28: قنا
- 29: الأقصر
- 30: أسوان
- 31: شمال سيناء
- 32: جنوب سيناء
- 33: الوادي الجديد
- 88: خارج مصر

---

## 🟡 3xxx - Date Validation Errors (أخطاء التحقق من التاريخ)

### ERR_3001 - INVALID_DATE
```
Code: ERR_3001
Message: Birth year <year> is invalid. Year cannot exceed 2099
Field: year
Example: Year 2100+
```
**الوصف بالعربية:** السنة خارج النطاق المقبول

---

### ERR_3002 - FUTURE_DATE
```
Code: ERR_3002
Message: Birth date <date> cannot be in the future
Field: birthDate
Example Input: "30512011201156" (if current year is 2026)
```
**الوصف بالعربية:** تاريخ الميلاد في المستقبل

---

### ERR_3003 - DATE_TOO_OLD
```
Code: ERR_3003
Message: Birth year <year> is too old. Year must be 1900 or later
Field: year
Example: Year before 1900
```
**الوصف بالعربية:** السنة قديمة جداً - قبل 1900

---

### ERR_3004 - IMPOSSIBLE_DATE
```
Code: ERR_3004
Message: Invalid day <day> for month <month>. This date does not exist
Field: day
Example Input: "29902301201156" (Feb 30)
Example Input: "29904311201156" (Apr 31)
```
**الوصف بالعربية:** التاريخ غير موجود (مثل 30 فبراير، 31 أبريل)

---

### ERR_3005 - MONTH_DAY_MISMATCH
```
Code: ERR_3005
Message: Invalid date: month/day combination does not exist
Field: date
Example Input: "29902301201156" (30/02)
```
**الوصف بالعربية:** التركيبة بين الشهر واليوم غير صحيحة

---

## 🔵 4xxx - Logical Validation Errors (أخطاء التحقق المنطقي)

### ERR_4001 - PERSON_TOO_OLD
```
Code: ERR_4001
Message: Birth date indicates age of <age> years, which exceeds reasonable human lifespan
Field: birthDate
Example: Someone born in 1800
```
**الوصف بالعربية:** العمر غير معقول - أكبر من 150 سنة

---

### ERR_4002 - PERSON_NOT_BORN
```
Code: ERR_4002
Message: Birth date indicates person has not been born yet
Field: birthDate
Example: Negative age
```
**الوصف بالعربية:** العمر سالب - الشخص لم يولد بعد

---

### ERR_4003 - INVALID_SERIAL
```
Code: ERR_4003
Message: Serial number cannot be 000
Field: serialNumber
Example Input: "29901011200006" (serial: 000)
```
**الوصف بالعربية:** الرقم التسلسلي لا يمكن أن يكون 000

---

## 📊 Error Response Format

جميع الأخطاء تأتي بهذا التنسيق:

```typescript
{
  code: string,        // كود الخطأ (ERR_XXXX)
  message: string,     // رسالة تفصيلية بالإنجليزية
  field?: string,      // اسم الحقل (اختياري)
  value?: any          // القيمة التي سببت الخطأ (اختياري)
}
```

### مثال:
```typescript
{
  code: "ERR_2003",
  message: "Invalid month '13'. Month must be between 01 and 12",
  field: "month",
  value: "13"
}
```

---

## 🎯 Error Categories Summary

| الفئة | النطاق | الوصف |
|------|--------|-------|
| Input Validation | 1000-1999 | أخطاء المدخلات الأساسية |
| Format Validation | 2000-2999 | أخطاء التنسيق والبنية |
| Date Validation | 3000-3999 | أخطاء التواريخ |
| Logical Validation | 4000-4999 | أخطاء منطقية |

---

## 💡 Tips for Error Handling

### 1. استخدم Safe Parse
```typescript
const result = NationalIDParser.safeParse(input);
if (!result.success) {
  console.log(result.error.code);
  console.log(result.error.message);
}
```

### 2. تحقق من فئة الخطأ
```typescript
if (error.code.startsWith('ERR_1')) {
  // خطأ في المدخلات
} else if (error.code.startsWith('ERR_2')) {
  // خطأ في التنسيق
}
```

### 3. اعرض رسائل مخصصة للمستخدم
```typescript
const errorMessages = {
  'ERR_1004': 'الرقم القومي يجب أن يكون 14 رقم',
  'ERR_2003': 'الشهر غير صحيح',
  // ...
};

const userMessage = errorMessages[error.code] || error.message;
```

---

## 🔍 Testing Different Error Codes

```typescript
// ERR_1004 - طول خاطئ
NationalIDParser.safeParse("123");

// ERR_1005 - أحرف
NationalIDParser.safeParse("2990101120115A");

// ERR_2002 - قرن خاطئ
NationalIDParser.safeParse("19901011201156");

// ERR_2003 - شهر خاطئ
NationalIDParser.safeParse("29913011201156");

// ERR_3004 - تاريخ مستحيل
NationalIDParser.safeParse("29902301201156");

// ERR_2005 - محافظة خاطئة
NationalIDParser.safeParse("29901019901156");
```

---

**Created with ❤️ for Egyptian Developers**
