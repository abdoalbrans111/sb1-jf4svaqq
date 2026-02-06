"use strict";
/**
 * Egyptian National ID Parser - Constants & Configuration
 * @module constants
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERROR_CODES = exports.VALIDATION_RULES = exports.GOVERNORATES = exports.ZODIAC_SIGNS = exports.REGIONS = exports.GENDERS = void 0;
exports.GENDERS = Object.freeze({
    male: { en: 'Male', ar: 'ذكر' },
    female: { en: 'Female', ar: 'أنثى' },
});
exports.REGIONS = Object.freeze({
    greater_cairo: { en: 'Greater Cairo', ar: 'القاهرة الكبرى' },
    delta: { en: 'Delta', ar: 'الدلتا' },
    lower_egypt: { en: 'Lower Egypt', ar: 'الوجه البحري' },
    upper_egypt: { en: 'Upper Egypt', ar: 'الصعيد' },
    coastal: { en: 'Coastal', ar: 'ساحلي' },
    sinai: { en: 'Sinai', ar: 'سيناء' },
    abroad: { en: 'Abroad', ar: 'خارج مصر' },
});
exports.ZODIAC_SIGNS = Object.freeze([
    { name: 'Capricorn', ar: 'الجدي', icon: '♑', cutoff: 19 },
    { name: 'Aquarius', ar: 'الدلو', icon: '♒', cutoff: 18 },
    { name: 'Pisces', ar: 'الحوت', icon: '♓', cutoff: 20 },
    { name: 'Aries', ar: 'الحمل', icon: '♈', cutoff: 19 },
    { name: 'Taurus', ar: 'الثور', icon: '♉', cutoff: 20 },
    { name: 'Gemini', ar: 'الجوزاء', icon: '♊', cutoff: 20 },
    { name: 'Cancer', ar: 'السرطان', icon: '♋', cutoff: 22 },
    { name: 'Leo', ar: 'الأسد', icon: '♌', cutoff: 22 },
    { name: 'Virgo', ar: 'العذراء', icon: '♍', cutoff: 22 },
    { name: 'Libra', ar: 'الميزان', icon: '♎', cutoff: 22 },
    { name: 'Scorpio', ar: 'العقرب', icon: '♏', cutoff: 21 },
    { name: 'Sagittarius', ar: 'القوس', icon: '♐', cutoff: 21 },
    { name: 'Capricorn', ar: 'الجدي', icon: '♑', cutoff: 31 },
]);
exports.GOVERNORATES = Object.freeze({
    '01': { en: 'Cairo', ar: 'القاهرة', region: 'greater_cairo' },
    '21': { en: 'Giza', ar: 'الجيزة', region: 'greater_cairo' },
    '23': { en: 'Qalyubia', ar: 'القليوبية', region: 'greater_cairo' },
    '02': { en: 'Alexandria', ar: 'الإسكندرية', region: 'coastal' },
    '03': { en: 'Port Said', ar: 'بورسعيد', region: 'coastal' },
    '04': { en: 'Suez', ar: 'السويس', region: 'coastal' },
    '10': { en: 'Dakahlia', ar: 'الدقهلية', region: 'delta' },
    '11': { en: 'Sharqia', ar: 'الشرقية', region: 'delta' },
    '12': { en: 'Kafr El Sheikh', ar: 'كفر الشيخ', region: 'delta' },
    '13': { en: 'Gharbia', ar: 'الغربية', region: 'delta' },
    '14': { en: 'Monufia', ar: 'المنوفية', region: 'delta' },
    '15': { en: 'Beheira', ar: 'البحيرة', region: 'delta' },
    '16': { en: 'Damietta', ar: 'دمياط', region: 'delta' },
    '17': { en: 'Ismailia', ar: 'الإسماعيلية', region: 'coastal' },
    '18': { en: 'Red Sea', ar: 'البحر الأحمر', region: 'coastal' },
    '19': { en: 'Matrouh', ar: 'مطروح', region: 'coastal' },
    '22': { en: 'Beni Suef', ar: 'بني سويف', region: 'upper_egypt' },
    '24': { en: 'Fayoum', ar: 'الفيوم', region: 'upper_egypt' },
    '25': { en: 'Minya', ar: 'المنيا', region: 'upper_egypt' },
    '26': { en: 'Asyut', ar: 'أسيوط', region: 'upper_egypt' },
    '27': { en: 'Sohag', ar: 'سوهاج', region: 'upper_egypt' },
    '28': { en: 'Qena', ar: 'قنا', region: 'upper_egypt' },
    '29': { en: 'Luxor', ar: 'الأقصر', region: 'upper_egypt' },
    '30': { en: 'Aswan', ar: 'أسوان', region: 'upper_egypt' },
    '31': { en: 'North Sinai', ar: 'شمال سيناء', region: 'sinai' },
    '32': { en: 'South Sinai', ar: 'جنوب سيناء', region: 'sinai' },
    '33': { en: 'New Valley', ar: 'الوادي الجديد', region: 'upper_egypt' },
    '88': { en: 'Outside Egypt', ar: 'خارج مصر', region: 'abroad' },
});
exports.VALIDATION_RULES = Object.freeze({
    ID_LENGTH: 14,
    MIN_CENTURY_CODE: 2,
    MAX_CENTURY_CODE: 3,
    MIN_MONTH: 1,
    MAX_MONTH: 12,
    MIN_DAY: 1,
    MAX_DAY: 31,
    MIN_YEAR_1900: 1900,
    MAX_YEAR_2099: 2099,
    LEGAL_AGE: 16,
    CARD_VALIDITY_YEARS: 7,
    STANDARD_ISSUE_AGE: 16,
});
exports.ERROR_CODES = Object.freeze({
    // Input validation errors (1xxx)
    EMPTY_INPUT: 'ERR_1001',
    NULL_INPUT: 'ERR_1002',
    INVALID_TYPE: 'ERR_1003',
    INVALID_LENGTH: 'ERR_1004',
    NON_NUMERIC: 'ERR_1005',
    // Format validation errors (2xxx)
    INVALID_FORMAT: 'ERR_2001',
    INVALID_CENTURY_CODE: 'ERR_2002',
    INVALID_MONTH: 'ERR_2003',
    INVALID_DAY: 'ERR_2004',
    INVALID_GOVERNORATE_CODE: 'ERR_2005',
    // Date validation errors (3xxx)
    INVALID_DATE: 'ERR_3001',
    FUTURE_DATE: 'ERR_3002',
    DATE_TOO_OLD: 'ERR_3003',
    IMPOSSIBLE_DATE: 'ERR_3004',
    MONTH_DAY_MISMATCH: 'ERR_3005',
    // Logical validation errors (4xxx)
    PERSON_TOO_OLD: 'ERR_4001',
    PERSON_NOT_BORN: 'ERR_4002',
    INVALID_SERIAL: 'ERR_4003',
});
//# sourceMappingURL=index.js.map