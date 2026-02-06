/**
 * Egyptian National ID Parser - Advanced Validation Module
 * @module validation
 */
import { ValidationError, ExtractedIDData, ValidationResult } from '../types';
/**
 * Custom Error class for National ID validation errors
 */
export declare class NationalIDValidationError extends Error {
    readonly code: string;
    readonly field?: string | undefined;
    readonly value?: any | undefined;
    constructor(code: string, message: string, field?: string | undefined, value?: any | undefined);
    toJSON(): ValidationError;
}
/**
 * Main validation function that orchestrates all validation checks
 * @param nationalId - The national ID string to validate
 * @returns Extracted and validated ID data
 * @throws {NationalIDValidationError} If validation fails
 */
export declare function validateNationalID(nationalId: any): ExtractedIDData;
/**
 * Safe wrapper that returns a result object instead of throwing
 */
export declare function safeValidateNationalID(nationalId: any): ValidationResult;
//# sourceMappingURL=index.d.ts.map