/**
 * Egyptian National ID Parser - Utility Functions
 * @module utils
 */
import { ZodiacSign } from '../types';
/**
 * Pads a number with leading zeros
 */
export declare function pad(n: number | string, length?: number): string;
/**
 * Formats a date object to DD/MM/YYYY
 */
export declare function formatDate(date: Date): string;
/**
 * Determines zodiac sign based on day and month
 */
export declare function getZodiacSign(day: number, month: number): ZodiacSign;
/**
 * Determines generation based on birth year
 */
export declare function getGeneration(year: number): string;
/**
 * Calculates age and related details
 */
export interface AgeDetails {
    age: number;
    daysToNextBirthday: number;
    isAdult: boolean;
}
export declare function calculateAgeDetails(birthDate: Date): AgeDetails;
/**
 * Gets the day of week name for a date
 */
export declare function getDayOfWeek(date: Date): string;
/**
 * Formats National ID with dashes
 */
export declare function formatIdWithDashes(id: string): string;
/**
 * Formats National ID with spaces
 */
export declare function formatIdWithSpaces(id: string): string;
/**
 * Estimates card issue and expiry dates
 */
export interface CardDates {
    issueDate: Date;
    expiryDate: Date;
    isExpired: boolean;
    isValid: boolean;
}
export declare function calculateCardDates(birthDate: Date): CardDates;
/**
 * Creates region flags object
 */
export interface RegionFlags {
    isGreaterCairo: boolean;
    isDelta: boolean;
    isLowerEgypt: boolean;
    isUpperEgypt: boolean;
    isCoastal: boolean;
    isSinai: boolean;
    isAbroad: boolean;
}
export declare function createRegionFlags(regionKey: string): RegionFlags;
//# sourceMappingURL=index.d.ts.map