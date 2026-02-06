"use strict";
/**
 * Egyptian National ID Parser - Advanced Validation Module
 * @module validation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.NationalIDValidationError = void 0;
exports.validateNationalID = validateNationalID;
exports.safeValidateNationalID = safeValidateNationalID;
const constants_1 = require("../constants");
/**
 * Custom Error class for National ID validation errors
 */
class NationalIDValidationError extends Error {
    constructor(code, message, field, value) {
        super(message);
        this.code = code;
        this.field = field;
        this.value = value;
        this.name = 'NationalIDValidationError';
        Object.setPrototypeOf(this, NationalIDValidationError.prototype);
    }
    toJSON() {
        return {
            code: this.code,
            message: this.message,
            field: this.field,
            value: this.value,
        };
    }
}
exports.NationalIDValidationError = NationalIDValidationError;
/**
 * Validates if input is null or undefined
 */
function validateInputExists(input) {
    if (input === null) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.NULL_INPUT, 'National ID input cannot be null', 'nationalId', null);
    }
    if (input === undefined) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.EMPTY_INPUT, 'National ID input cannot be undefined', 'nationalId', undefined);
    }
}
/**
 * Validates input type
 */
function validateInputType(input) {
    if (typeof input !== 'string') {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.INVALID_TYPE, `National ID must be a string, received ${typeof input}`, 'nationalId', input);
    }
}
/**
 * Validates input is not empty after trimming
 */
function validateNotEmpty(input) {
    const trimmed = input.trim();
    if (trimmed.length === 0) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.EMPTY_INPUT, 'National ID cannot be empty or contain only whitespace', 'nationalId', input);
    }
}
/**
 * Validates exact length of National ID
 */
function validateLength(input) {
    if (input.length !== constants_1.VALIDATION_RULES.ID_LENGTH) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.INVALID_LENGTH, `National ID must be exactly ${constants_1.VALIDATION_RULES.ID_LENGTH} digits, received ${input.length}`, 'nationalId', input);
    }
}
/**
 * Validates that input contains only numeric characters
 */
function validateNumericOnly(input) {
    if (!/^\d+$/.test(input)) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.NON_NUMERIC, 'National ID must contain only numeric digits (0-9)', 'nationalId', input);
    }
}
/**
 * Validates and extracts ID format using regex
 */
function validateAndExtractFormat(id) {
    // Groups: [1]Century, [2]YY, [3]MM, [4]DD, [5]Gov, [6]Serial, [7]Gender, [8]Check
    const regex = /^(\d)(\d{2})(\d{2})(\d{2})(\d{2})(\d{3})(\d)(\d)$/;
    const match = id.match(regex);
    if (!match) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.INVALID_FORMAT, 'National ID format is invalid. Expected format: CYYMMDDGGSSSG (C=Century, YY=Year, MM=Month, DD=Day, GG=Governorate, SSS=Serial, G=Gender)', 'nationalId', id);
    }
    return match;
}
/**
 * Validates century code
 */
function validateCenturyCode(centuryCode) {
    const code = parseInt(centuryCode, 10);
    if (code < constants_1.VALIDATION_RULES.MIN_CENTURY_CODE || code > constants_1.VALIDATION_RULES.MAX_CENTURY_CODE) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.INVALID_CENTURY_CODE, `Invalid century code '${centuryCode}'. Valid codes are 2 (for 1900s) or 3 (for 2000s)`, 'centuryCode', centuryCode);
    }
}
/**
 * Validates month value
 */
function validateMonth(monthStr) {
    const month = parseInt(monthStr, 10);
    if (month < constants_1.VALIDATION_RULES.MIN_MONTH || month > constants_1.VALIDATION_RULES.MAX_MONTH) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.INVALID_MONTH, `Invalid month '${monthStr}'. Month must be between 01 and 12`, 'month', monthStr);
    }
}
/**
 * Validates day value (basic range check)
 */
function validateDayRange(dayStr) {
    const day = parseInt(dayStr, 10);
    if (day < constants_1.VALIDATION_RULES.MIN_DAY || day > constants_1.VALIDATION_RULES.MAX_DAY) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.INVALID_DAY, `Invalid day '${dayStr}'. Day must be between 01 and 31`, 'day', dayStr);
    }
}
/**
 * Validates governorate code
 */
function validateGovernorateCode(govCode) {
    if (!constants_1.GOVERNORATES[govCode]) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.INVALID_GOVERNORATE_CODE, `Invalid governorate code '${govCode}'. This code does not correspond to any Egyptian governorate`, 'governorateCode', govCode);
    }
}
/**
 * Validates year is within acceptable range
 */
function validateYearRange(year) {
    if (year < constants_1.VALIDATION_RULES.MIN_YEAR_1900) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.DATE_TOO_OLD, `Birth year ${year} is too old. Year must be ${constants_1.VALIDATION_RULES.MIN_YEAR_1900} or later`, 'year', year);
    }
    if (year > constants_1.VALIDATION_RULES.MAX_YEAR_2099) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.INVALID_DATE, `Birth year ${year} is invalid. Year cannot exceed ${constants_1.VALIDATION_RULES.MAX_YEAR_2099}`, 'year', year);
    }
}
/**
 * Validates that the date is not in the future
 */
function validateNotFutureDate(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date > today) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.FUTURE_DATE, `Birth date ${date.toISOString().split('T')[0]} cannot be in the future`, 'birthDate', date);
    }
}
/**
 * Validates that the constructed date matches input components
 * This catches invalid dates like February 30, April 31, etc.
 */
function validateDateReality(date, expectedYear, expectedMonth, expectedDay) {
    const actualYear = date.getFullYear();
    const actualMonth = date.getMonth() + 1;
    const actualDay = date.getDate();
    if (actualYear !== expectedYear) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.IMPOSSIBLE_DATE, `Date construction failed: year mismatch (expected ${expectedYear}, got ${actualYear})`, 'year', { expected: expectedYear, actual: actualYear });
    }
    if (actualMonth !== expectedMonth) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.MONTH_DAY_MISMATCH, `Invalid date: month/day combination does not exist (${expectedMonth}/${expectedDay})`, 'date', { month: expectedMonth, day: expectedDay });
    }
    if (actualDay !== expectedDay) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.IMPOSSIBLE_DATE, `Invalid day ${expectedDay} for month ${expectedMonth}. This date does not exist`, 'day', { month: expectedMonth, day: expectedDay });
    }
}
/**
 * Validates that the person's age is reasonable (not impossibly old)
 */
function validateReasonableAge(birthDate) {
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    // Maximum reasonable age (e.g., 150 years)
    const MAX_REASONABLE_AGE = 150;
    if (age > MAX_REASONABLE_AGE) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.PERSON_TOO_OLD, `Birth date indicates age of ${age} years, which exceeds reasonable human lifespan`, 'birthDate', birthDate);
    }
    if (age < 0) {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.PERSON_NOT_BORN, 'Birth date indicates person has not been born yet', 'birthDate', birthDate);
    }
}
/**
 * Validates serial number (basic check for all zeros or invalid patterns)
 */
function validateSerialNumber(serial) {
    // Check for all zeros
    if (serial === '000') {
        throw new NationalIDValidationError(constants_1.ERROR_CODES.INVALID_SERIAL, 'Serial number cannot be 000', 'serialNumber', serial);
    }
    // Additional patterns can be added here
}
/**
 * Main validation function that orchestrates all validation checks
 * @param nationalId - The national ID string to validate
 * @returns Extracted and validated ID data
 * @throws {NationalIDValidationError} If validation fails
 */
function validateNationalID(nationalId) {
    // Phase 1: Input Validation
    validateInputExists(nationalId);
    validateInputType(nationalId);
    const trimmedId = nationalId.trim();
    validateNotEmpty(trimmedId);
    validateLength(trimmedId);
    validateNumericOnly(trimmedId);
    // Phase 2: Format Validation & Extraction
    const match = validateAndExtractFormat(trimmedId);
    const [_fullMatch, centuryCode, yearDigits, monthDigits, dayDigits, governorateCode, serialNumber, genderCode, checkDigit,] = match;
    // Phase 3: Component Validation
    validateCenturyCode(centuryCode);
    validateMonth(monthDigits);
    validateDayRange(dayDigits);
    validateGovernorateCode(governorateCode);
    validateSerialNumber(serialNumber);
    // Phase 4: Date Construction & Validation
    const fullYear = (centuryCode === '2' ? 1900 : 2000) + parseInt(yearDigits, 10);
    validateYearRange(fullYear);
    const month = parseInt(monthDigits, 10);
    const day = parseInt(dayDigits, 10);
    const birthDate = new Date(fullYear, month - 1, day);
    // Phase 5: Date Reality Validation
    validateDateReality(birthDate, fullYear, month, day);
    validateNotFutureDate(birthDate);
    validateReasonableAge(birthDate);
    // Return validated and extracted data
    return {
        centuryCode,
        yearDigits,
        monthDigits,
        dayDigits,
        governorateCode,
        serialNumber,
        genderCode,
        checkDigit,
        fullYear,
        birthDate,
    };
}
/**
 * Safe wrapper that returns a result object instead of throwing
 */
function safeValidateNationalID(nationalId) {
    try {
        const data = validateNationalID(nationalId);
        return { success: true, data };
    }
    catch (error) {
        if (error instanceof NationalIDValidationError) {
            return { success: false, error: error.toJSON() };
        }
        // Unexpected error
        return {
            success: false,
            error: {
                code: 'ERR_UNKNOWN',
                message: error instanceof Error ? error.message : 'An unknown error occurred',
            },
        };
    }
}
//# sourceMappingURL=index.js.map