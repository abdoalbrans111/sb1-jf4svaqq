"use strict";
/**
 * Egyptian National ID Parser - Utility Functions
 * @module utils
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.pad = pad;
exports.formatDate = formatDate;
exports.getZodiacSign = getZodiacSign;
exports.getGeneration = getGeneration;
exports.calculateAgeDetails = calculateAgeDetails;
exports.getDayOfWeek = getDayOfWeek;
exports.formatIdWithDashes = formatIdWithDashes;
exports.formatIdWithSpaces = formatIdWithSpaces;
exports.calculateCardDates = calculateCardDates;
exports.createRegionFlags = createRegionFlags;
const constants_1 = require("../constants");
/**
 * Pads a number with leading zeros
 */
function pad(n, length = 2) {
    return String(n).padStart(length, '0');
}
/**
 * Formats a date object to DD/MM/YYYY
 */
function formatDate(date) {
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}
/**
 * Determines zodiac sign based on day and month
 */
function getZodiacSign(day, month) {
    const monthIndex = month - 1;
    if (day <= constants_1.ZODIAC_SIGNS[monthIndex].cutoff) {
        return constants_1.ZODIAC_SIGNS[monthIndex];
    }
    return constants_1.ZODIAC_SIGNS[month % 12];
}
/**
 * Determines generation based on birth year
 */
function getGeneration(year) {
    if (year < 1946)
        return 'Traditionalist';
    if (year < 1965)
        return 'Baby Boomer';
    if (year < 1981)
        return 'Generation X';
    if (year < 1997)
        return 'Millennial (Gen Y)';
    if (year < 2013)
        return 'Gen Z';
    return 'Gen Alpha';
}
function calculateAgeDetails(birthDate) {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    // Adjust age if birthday hasn't occurred this year yet
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    // Calculate next birthday
    const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    // If birthday has passed this year, next birthday is next year
    if (today > nextBirthday) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    // Calculate days until next birthday
    const diffTime = Math.abs(nextBirthday.getTime() - today.getTime());
    const daysToNextBirthday = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return {
        age,
        daysToNextBirthday,
        isAdult: age >= constants_1.VALIDATION_RULES.LEGAL_AGE,
    };
}
/**
 * Gets the day of week name for a date
 */
function getDayOfWeek(date) {
    return date.toLocaleDateString('en-US', { weekday: 'long' });
}
/**
 * Formats National ID with dashes
 */
function formatIdWithDashes(id) {
    return `${id[0]}-${id.slice(1, 7)}-${id.slice(7)}`;
}
/**
 * Formats National ID with spaces
 */
function formatIdWithSpaces(id) {
    return `${id[0]} ${id.slice(1, 7)} ${id.slice(7)}`;
}
function calculateCardDates(birthDate) {
    const issueYear = birthDate.getFullYear() + constants_1.VALIDATION_RULES.STANDARD_ISSUE_AGE;
    const issueDate = new Date(issueYear, birthDate.getMonth(), birthDate.getDate());
    const expiryDate = new Date(issueDate.getFullYear() + constants_1.VALIDATION_RULES.CARD_VALIDITY_YEARS, issueDate.getMonth(), issueDate.getDate());
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return {
        issueDate,
        expiryDate,
        isExpired: expiryDate < today,
        isValid: expiryDate >= today,
    };
}
function createRegionFlags(regionKey) {
    return {
        isGreaterCairo: regionKey === 'greater_cairo',
        isDelta: regionKey === 'delta',
        isLowerEgypt: regionKey === 'lower_egypt',
        isUpperEgypt: regionKey === 'upper_egypt',
        isCoastal: regionKey === 'coastal',
        isSinai: regionKey === 'sinai',
        isAbroad: regionKey === 'abroad',
    };
}
//# sourceMappingURL=index.js.map