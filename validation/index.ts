/**
 * Egyptian National ID Parser - Advanced Validation Module
 * @module validation
 */

import { ValidationError, ExtractedIDData, ValidationResult } from '../types';
import { GOVERNORATES, VALIDATION_RULES, ERROR_CODES } from '../constants';

/**
 * Custom Error class for National ID validation errors
 */
export class NationalIDValidationError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly field?: string,
    public readonly value?: any
  ) {
    super(message);
    this.name = 'NationalIDValidationError';
    Object.setPrototypeOf(this, NationalIDValidationError.prototype);
  }

  toJSON(): ValidationError {
    return {
      code: this.code,
      message: this.message,
      field: this.field,
      value: this.value,
    };
  }
}

/**
 * Validates if input is null or undefined
 */
function validateInputExists(input: any): void {
  if (input === null) {
    throw new NationalIDValidationError(
      ERROR_CODES.NULL_INPUT,
      'National ID input cannot be null',
      'nationalId',
      null
    );
  }

  if (input === undefined) {
    throw new NationalIDValidationError(
      ERROR_CODES.EMPTY_INPUT,
      'National ID input cannot be undefined',
      'nationalId',
      undefined
    );
  }
}

/**
 * Validates input type
 */
function validateInputType(input: any): void {
  if (typeof input !== 'string') {
    throw new NationalIDValidationError(
      ERROR_CODES.INVALID_TYPE,
      `National ID must be a string, received ${typeof input}`,
      'nationalId',
      input
    );
  }
}

/**
 * Validates input is not empty after trimming
 */
function validateNotEmpty(input: string): void {
  const trimmed = input.trim();
  if (trimmed.length === 0) {
    throw new NationalIDValidationError(
      ERROR_CODES.EMPTY_INPUT,
      'National ID cannot be empty or contain only whitespace',
      'nationalId',
      input
    );
  }
}

/**
 * Validates exact length of National ID
 */
function validateLength(input: string): void {
  if (input.length !== VALIDATION_RULES.ID_LENGTH) {
    throw new NationalIDValidationError(
      ERROR_CODES.INVALID_LENGTH,
      `National ID must be exactly ${VALIDATION_RULES.ID_LENGTH} digits, received ${input.length}`,
      'nationalId',
      input
    );
  }
}

/**
 * Validates that input contains only numeric characters
 */
function validateNumericOnly(input: string): void {
  if (!/^\d+$/.test(input)) {
    throw new NationalIDValidationError(
      ERROR_CODES.NON_NUMERIC,
      'National ID must contain only numeric digits (0-9)',
      'nationalId',
      input
    );
  }
}

/**
 * Validates and extracts ID format using regex
 */
function validateAndExtractFormat(id: string): RegExpMatchArray {
  // Groups: [1]Century, [2]YY, [3]MM, [4]DD, [5]Gov, [6]Serial, [7]Gender, [8]Check
  const regex = /^(\d)(\d{2})(\d{2})(\d{2})(\d{2})(\d{3})(\d)(\d)$/;
  const match = id.match(regex);

  if (!match) {
    throw new NationalIDValidationError(
      ERROR_CODES.INVALID_FORMAT,
      'National ID format is invalid. Expected format: CYYMMDDGGSSSG (C=Century, YY=Year, MM=Month, DD=Day, GG=Governorate, SSS=Serial, G=Gender)',
      'nationalId',
      id
    );
  }

  return match;
}

/**
 * Validates century code
 */
function validateCenturyCode(centuryCode: string): void {
  const code = parseInt(centuryCode, 10);
  
  if (code < VALIDATION_RULES.MIN_CENTURY_CODE || code > VALIDATION_RULES.MAX_CENTURY_CODE) {
    throw new NationalIDValidationError(
      ERROR_CODES.INVALID_CENTURY_CODE,
      `Invalid century code '${centuryCode}'. Valid codes are 2 (for 1900s) or 3 (for 2000s)`,
      'centuryCode',
      centuryCode
    );
  }
}

/**
 * Validates month value
 */
function validateMonth(monthStr: string): void {
  const month = parseInt(monthStr, 10);

  if (month < VALIDATION_RULES.MIN_MONTH || month > VALIDATION_RULES.MAX_MONTH) {
    throw new NationalIDValidationError(
      ERROR_CODES.INVALID_MONTH,
      `Invalid month '${monthStr}'. Month must be between 01 and 12`,
      'month',
      monthStr
    );
  }
}

/**
 * Validates day value (basic range check)
 */
function validateDayRange(dayStr: string): void {
  const day = parseInt(dayStr, 10);

  if (day < VALIDATION_RULES.MIN_DAY || day > VALIDATION_RULES.MAX_DAY) {
    throw new NationalIDValidationError(
      ERROR_CODES.INVALID_DAY,
      `Invalid day '${dayStr}'. Day must be between 01 and 31`,
      'day',
      dayStr
    );
  }
}

/**
 * Validates governorate code
 */
function validateGovernorateCode(govCode: string): void {
  if (!GOVERNORATES[govCode]) {
    throw new NationalIDValidationError(
      ERROR_CODES.INVALID_GOVERNORATE_CODE,
      `Invalid governorate code '${govCode}'. This code does not correspond to any Egyptian governorate`,
      'governorateCode',
      govCode
    );
  }
}

/**
 * Validates year is within acceptable range
 */
function validateYearRange(year: number): void {
  if (year < VALIDATION_RULES.MIN_YEAR_1900) {
    throw new NationalIDValidationError(
      ERROR_CODES.DATE_TOO_OLD,
      `Birth year ${year} is too old. Year must be ${VALIDATION_RULES.MIN_YEAR_1900} or later`,
      'year',
      year
    );
  }

  if (year > VALIDATION_RULES.MAX_YEAR_2099) {
    throw new NationalIDValidationError(
      ERROR_CODES.INVALID_DATE,
      `Birth year ${year} is invalid. Year cannot exceed ${VALIDATION_RULES.MAX_YEAR_2099}`,
      'year',
      year
    );
  }
}

/**
 * Validates that the date is not in the future
 */
function validateNotFutureDate(date: Date): void {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (date > today) {
    throw new NationalIDValidationError(
      ERROR_CODES.FUTURE_DATE,
      `Birth date ${date.toISOString().split('T')[0]} cannot be in the future`,
      'birthDate',
      date
    );
  }
}

/**
 * Validates that the constructed date matches input components
 * This catches invalid dates like February 30, April 31, etc.
 */
function validateDateReality(
  date: Date,
  expectedYear: number,
  expectedMonth: number,
  expectedDay: number
): void {
  const actualYear = date.getFullYear();
  const actualMonth = date.getMonth() + 1;
  const actualDay = date.getDate();

  if (actualYear !== expectedYear) {
    throw new NationalIDValidationError(
      ERROR_CODES.IMPOSSIBLE_DATE,
      `Date construction failed: year mismatch (expected ${expectedYear}, got ${actualYear})`,
      'year',
      { expected: expectedYear, actual: actualYear }
    );
  }

  if (actualMonth !== expectedMonth) {
    throw new NationalIDValidationError(
      ERROR_CODES.MONTH_DAY_MISMATCH,
      `Invalid date: month/day combination does not exist (${expectedMonth}/${expectedDay})`,
      'date',
      { month: expectedMonth, day: expectedDay }
    );
  }

  if (actualDay !== expectedDay) {
    throw new NationalIDValidationError(
      ERROR_CODES.IMPOSSIBLE_DATE,
      `Invalid day ${expectedDay} for month ${expectedMonth}. This date does not exist`,
      'day',
      { month: expectedMonth, day: expectedDay }
    );
  }
}

/**
 * Validates that the person's age is reasonable (not impossibly old)
 */
function validateReasonableAge(birthDate: Date): void {
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();

  // Maximum reasonable age (e.g., 150 years)
  const MAX_REASONABLE_AGE = 150;

  if (age > MAX_REASONABLE_AGE) {
    throw new NationalIDValidationError(
      ERROR_CODES.PERSON_TOO_OLD,
      `Birth date indicates age of ${age} years, which exceeds reasonable human lifespan`,
      'birthDate',
      birthDate
    );
  }

  if (age < 0) {
    throw new NationalIDValidationError(
      ERROR_CODES.PERSON_NOT_BORN,
      'Birth date indicates person has not been born yet',
      'birthDate',
      birthDate
    );
  }
}

/**
 * Validates serial number (basic check for all zeros or invalid patterns)
 */
function validateSerialNumber(serial: string): void {
  // Check for all zeros
  if (serial === '000') {
    throw new NationalIDValidationError(
      ERROR_CODES.INVALID_SERIAL,
      'Serial number cannot be 000',
      'serialNumber',
      serial
    );
  }

  // Additional patterns can be added here
}

/**
 * Main validation function that orchestrates all validation checks
 * @param nationalId - The national ID string to validate
 * @returns Extracted and validated ID data
 * @throws {NationalIDValidationError} If validation fails
 */
export function validateNationalID(nationalId: any): ExtractedIDData {
  // Phase 1: Input Validation
  validateInputExists(nationalId);
  validateInputType(nationalId);
  
  const trimmedId = nationalId.trim();
  validateNotEmpty(trimmedId);
  validateLength(trimmedId);
  validateNumericOnly(trimmedId);

  // Phase 2: Format Validation & Extraction
  const match = validateAndExtractFormat(trimmedId);
  const [
    _fullMatch,
    centuryCode,
    yearDigits,
    monthDigits,
    dayDigits,
    governorateCode,
    serialNumber,
    genderCode,
    checkDigit,
  ] = match;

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
export function safeValidateNationalID(nationalId: any): ValidationResult {
  try {
    const data = validateNationalID(nationalId);
    return { success: true, data };
  } catch (error) {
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
