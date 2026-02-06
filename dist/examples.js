"use strict";
/**
 * Egyptian National ID Parser - Usage Examples
 */
Object.defineProperty(exports, "__esModule", { value: true });
const parser_1 = require("./parser");
const ui_1 = require("./ui");
const validation_1 = require("./validation");
const extractor_1 = require("./extractor");
console.log('='.repeat(70));
console.log('🇪🇬 EGYPTIAN NATIONAL ID PARSER - EXAMPLES');
console.log('='.repeat(70));
// ============================================================================
// Example 1: Basic Parsing with Error Throwing
// ============================================================================
console.log('\n📌 Example 1: Basic Parsing (throws on error)\n');
try {
    const result = parser_1.NationalIDParser.parse('29901011201156');
    console.log('✅ Parsing successful!');
    console.log('Name:', result.governorate.en);
    console.log('Age:', result.birth.age);
    console.log('Gender:', result.gender.en);
}
catch (error) {
    console.error('❌ Error:', error.message);
}
// ============================================================================
// Example 2: Safe Parsing (returns result object)
// ============================================================================
console.log('\n📌 Example 2: Safe Parsing (no throw)\n');
const result1 = parser_1.NationalIDParser.safeParse('29901011201156');
if (result1.success) {
    console.log('✅ Valid ID');
    console.log('Birth Date:', result1.data.birth.date);
    console.log('Governorate:', result1.data.governorate.en);
}
else {
    console.log('❌ Invalid ID');
    console.log('Error Code:', result1.error.code);
    console.log('Error Message:', result1.error.message);
}
// ============================================================================
// Example 3: Validation Only
// ============================================================================
console.log('\n📌 Example 3: Validation Only\n');
try {
    const validated = (0, validation_1.validateNationalID)('29901011201156');
    console.log('✅ Validation passed');
    console.log('Birth Date Object:', validated.birthDate);
    console.log('Governorate Code:', validated.governorateCode);
}
catch (error) {
    console.error('❌ Validation failed:', error.message);
}
// ============================================================================
// Example 4: Data Extraction
// ============================================================================
console.log('\n📌 Example 4: Data Extraction\n');
try {
    const extracted = (0, extractor_1.getDataFromId)('29901011201156');
    console.log('✅ Data extracted successfully');
    console.log('Century Code:', extracted.centuryCode);
    console.log('Full Year:', extracted.fullYear);
    console.log('Serial Number:', extracted.serialNumber);
}
catch (error) {
    console.error('❌ Extraction failed:', error.message);
}
// ============================================================================
// Example 5: Full Console Rendering
// ============================================================================
console.log('\n📌 Example 5: Full Console Rendering\n');
const result2 = parser_1.NationalIDParser.safeParse('29901011201156');
(0, ui_1.render)(result2);
// ============================================================================
// Example 6: Testing Invalid IDs
// ============================================================================
console.log('\n📌 Example 6: Testing Invalid IDs\n');
const invalidIDs = [
    '', // Empty
    '123', // Too short
    '12345678901234567', // Too long
    'abcd1234567890', // Non-numeric
    '19901011201156', // Invalid century
    '29913011201156', // Invalid month
    '29901321201156', // Invalid day
    '29999011201156', // Invalid governorate
    '29902301201156', // Invalid date (Feb 30)
];
invalidIDs.forEach((id, index) => {
    const result = parser_1.NationalIDParser.safeParse(id);
    if (!result.success) {
        console.log(`\nTest ${index + 1}: "${id}"`);
        console.log(`  ❌ ${result.error.code}: ${result.error.message}`);
    }
});
// ============================================================================
// Example 7: Testing Valid IDs from Different Governorates
// ============================================================================
console.log('\n📌 Example 7: Testing Different Governorates\n');
const validIDs = [
    { id: '29901011201156', name: 'Cairo' },
    { id: '29902021234567', name: 'Alexandria' },
    { id: '30010101234561', name: 'Cairo (2000s)' },
    { id: '29922011234568', name: 'Giza' },
    { id: '29930011234562', name: 'Aswan' },
];
validIDs.forEach(({ id, name }) => {
    const result = parser_1.NationalIDParser.safeParse(id);
    if (result.success) {
        console.log(`✅ ${name}: ${result.data.governorate.en} - Age: ${result.data.birth.age}`);
    }
});
// ============================================================================
// Example 8: Accessing Specific Data
// ============================================================================
console.log('\n📌 Example 8: Accessing Specific Data\n');
const result3 = parser_1.NationalIDParser.safeParse('29901011201156');
if (result3.success) {
    const { data } = result3;
    console.log('🎂 Birth Information:');
    console.log(`   Date: ${data.birth.date}`);
    console.log(`   Day: ${data.birth.dayName}`);
    console.log(`   Age: ${data.birth.age} years`);
    console.log(`   Zodiac: ${data.birth.zodiac.icon} ${data.birth.zodiac.name}`);
    console.log('\n👤 Personal Information:');
    console.log(`   Gender: ${data.gender.en} (${data.gender.ar})`);
    console.log(`   Legal Adult: ${data.birth.isAdult ? 'Yes' : 'No'}`);
    console.log('\n📍 Location Information:');
    console.log(`   Governorate: ${data.governorate.en} (${data.governorate.ar})`);
    console.log(`   Region: ${data.region.en}`);
    console.log(`   Upper Egypt: ${data.region.isUpperEgypt}`);
    console.log('\n💳 Card Information:');
    console.log(`   Status: ${data.card.isValid ? 'Valid' : 'Expired'}`);
    console.log(`   Expiry: ${data.card.estimatedExpiry}`);
}
// ============================================================================
// Example 9: Error Handling Best Practices
// ============================================================================
console.log('\n📌 Example 9: Error Handling Best Practices\n');
function processNationalID(id) {
    const result = parser_1.NationalIDParser.safeParse(id);
    if (!result.success) {
        const { error } = result;
        // Log detailed error information
        console.error('Validation failed!');
        console.error(`  Code: ${error.code}`);
        console.error(`  Message: ${error.message}`);
        if (error.field) {
            console.error(`  Field: ${error.field}`);
        }
        if (error.value !== undefined) {
            console.error(`  Value: ${JSON.stringify(error.value)}`);
        }
        // Handle specific error types
        if (error.code.startsWith('ERR_1')) {
            console.error('  Category: Input Validation Error');
        }
        else if (error.code.startsWith('ERR_2')) {
            console.error('  Category: Format Validation Error');
        }
        else if (error.code.startsWith('ERR_3')) {
            console.error('  Category: Date Validation Error');
        }
        else if (error.code.startsWith('ERR_4')) {
            console.error('  Category: Logical Validation Error');
        }
        return;
    }
    console.log('✅ ID is valid and processed successfully');
}
processNationalID('invalid');
// ============================================================================
// Example 10: Batch Processing
// ============================================================================
console.log('\n📌 Example 10: Batch Processing\n');
const batchIDs = [
    '29901011201156',
    '30010101234561',
    'invalid_id',
    '29902021234567',
];
const results = batchIDs.map(id => ({
    id,
    result: parser_1.NationalIDParser.safeParse(id)
}));
const valid = results.filter(r => r.result.success);
const invalid = results.filter(r => !r.result.success);
console.log(`Total IDs: ${batchIDs.length}`);
console.log(`Valid: ${valid.length}`);
console.log(`Invalid: ${invalid.length}`);
console.log('\nValid IDs:');
valid.forEach(({ id, result }) => {
    if (result.success) {
        console.log(`  ✅ ${id} - ${result.data.governorate.en}`);
    }
});
console.log('\nInvalid IDs:');
invalid.forEach(({ id, result }) => {
    if (!result.success) {
        console.log(`  ❌ ${id} - ${result.error.code}`);
    }
});
console.log('\n' + '='.repeat(70));
console.log('End of Examples');
console.log('='.repeat(70) + '\n');
//# sourceMappingURL=examples.js.map