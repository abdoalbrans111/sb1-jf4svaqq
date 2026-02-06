# 🇪🇬 Egyptian National ID Parser - Professional Edition

A robust, professional TypeScript library for parsing and validating Egyptian National IDs with comprehensive error handling and data extraction.

## ✨ Features

- **🔒 Advanced Validation**: Multi-layered validation with detailed error codes and messages
- **📊 Complete Data Extraction**: Birth date, age, gender, governorate, zodiac, generation, and more
- **🎯 Type-Safe**: Full TypeScript support with comprehensive type definitions
- **🏗️ Modular Architecture**: Clean separation of concerns across multiple modules
- **⚡ Error Handling**: Professional error handling with custom error classes
- **🌍 Bilingual Support**: English and Arabic language support
- **📝 Well Documented**: Comprehensive JSDoc comments throughout

## 🏛️ Architecture

```
egyptian-national-id-parser/
├── types/           # TypeScript type definitions
├── constants/       # Configuration and constants
├── validation/      # Advanced validation logic
├── extractor/       # Data extraction module
├── utils/           # Utility functions
├── parser/          # Main parser logic
├── ui/              # Console rendering
├── index.ts         # Main export file
└── main.ts          # Execution entry point
```

## 📦 Installation

```bash
npm install
```

## 🚀 Usage

### Basic Usage

```typescript
import { NationalIDParser } from './parser';

// Parse with error throwing
try {
  const result = NationalIDParser.parse('29901011201156');
  console.log(result);
} catch (error) {
  console.error(error.message);
}

// Safe parse (returns result object)
const result = NationalIDParser.safeParse('29901011201156');

if (result.success) {
  console.log(result.data);
} else {
  console.error(result.error);
}
```

### Using Individual Modules

```typescript
import { validateNationalID } from './validation';
import { getDataFromId } from './extractor';

// Just validate
const extractedData = validateNationalID('29901011201156');

// Extract data
const data = getDataFromId('29901011201156');
```

### Console UI

```typescript
import { NationalIDParser } from './parser';
import { render } from './ui';

const result = NationalIDParser.safeParse('29901011201156');
render(result);
```

## 🔍 Validation

The library includes comprehensive validation that checks:

### Input Validation
- ✅ Non-null/undefined input
- ✅ Correct data type (string)
- ✅ Non-empty after trimming
- ✅ Exact length (14 digits)
- ✅ Numeric characters only

### Format Validation
- ✅ Valid century code (2 or 3)
- ✅ Valid month (01-12)
- ✅ Valid day range (01-31)
- ✅ Valid governorate code
- ✅ Valid serial number pattern

### Date Validation
- ✅ Date exists (no Feb 30, Apr 31, etc.)
- ✅ Date not in future
- ✅ Reasonable age range
- ✅ Year within acceptable range

### Error Codes

All validation errors include structured error codes:

```typescript
{
  code: 'ERR_1001',        // Categorized error code
  message: 'Detailed error description',
  field: 'nationalId',     // Field that failed
  value: '123'             // Value that caused error
}
```

Error code categories:
- `1xxx`: Input validation errors
- `2xxx`: Format validation errors
- `3xxx`: Date validation errors
- `4xxx`: Logical validation errors

## 📤 Output Structure

```typescript
{
  nationalId: "29901011201156",
  birth: {
    date: "01/01/1999",
    year: 1999,
    month: "01",
    day: "01",
    dayName: "Friday",
    age: 27,
    daysToNextBirthday: 329,
    isAdult: true,
    zodiac: { name: "Capricorn", ar: "الجدي", icon: "♑" },
    generation: "Millennial (Gen Y)"
  },
  gender: { en: "Male", ar: "ذكر" },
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
    // ... other region flags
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

## 🛠️ Development

### Build

```bash
npm run build
```

### Run

```bash
npm start
```

### Development Mode

```bash
npm run dev
```

## 📋 Example Error Messages

```
Error Code:    ERR_1004
Error Message: National ID must be exactly 14 digits, received 13
Field:         nationalId
Value:         "2990101120115"
```

```
Error Code:    ERR_3005
Error Message: Invalid date: month/day combination does not exist (02/30)
Field:         date
Value:         {"month":2,"day":30}
```

## 🎯 Type Safety

All functions are fully typed with TypeScript:

```typescript
function parseNationalID(id: any): ParsedNationalID
function safeParseNationalID(id: any): ParseResult
function validateNationalID(id: any): ExtractedIDData
function getDataFromId(id: any): ExtractedIDData
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use in your projects!

## 🙏 Acknowledgments

- Egyptian National ID structure and validation rules
- TypeScript community for excellent tooling

---

Made with ❤️ for the Egyptian developer community
