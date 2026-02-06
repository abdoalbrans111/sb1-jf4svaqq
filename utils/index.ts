/**
 * Egyptian National ID Parser - Utility Functions
 * @module utils
 */

import { ZodiacSign } from '../types';
import { ZODIAC_SIGNS, VALIDATION_RULES } from '../constants';

/**
 * Pads a number with leading zeros
 */
export function pad(n: number | string, length: number = 2): string {
  return String(n).padStart(length, '0');
}

/**
 * Formats a date object to DD/MM/YYYY
 */
export function formatDate(date: Date): string {
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

/**
 * Determines zodiac sign based on day and month
 */
export function getZodiacSign(day: number, month: number): ZodiacSign {
  const monthIndex = month - 1;
  
  if (day <= ZODIAC_SIGNS[monthIndex].cutoff) {
    return ZODIAC_SIGNS[monthIndex];
  }
  
  return ZODIAC_SIGNS[month % 12];
}

/**
 * Determines generation based on birth year
 */
export function getGeneration(year: number): string {
  if (year < 1946) return 'Traditionalist';
  if (year < 1965) return 'Baby Boomer';
  if (year < 1981) return 'Generation X';
  if (year < 1997) return 'Millennial (Gen Y)';
  if (year < 2013) return 'Gen Z';
  return 'Gen Alpha';
}

/**
 * Calculates age and related details
 */
export interface AgeDetails {
  age: number;
  daysToNextBirthday: number;
  isAdult: boolean;
}

export function calculateAgeDetails(birthDate: Date): AgeDetails {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  // Adjust age if birthday hasn't occurred this year yet
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  // Calculate next birthday
  const nextBirthday = new Date(
    today.getFullYear(),
    birthDate.getMonth(),
    birthDate.getDate()
  );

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
    isAdult: age >= VALIDATION_RULES.LEGAL_AGE,
  };
}

/**
 * Gets the day of week name for a date
 */
export function getDayOfWeek(date: Date): string {
  return date.toLocaleDateString('en-US', { weekday: 'long' });
}

/**
 * Formats National ID with dashes
 */
export function formatIdWithDashes(id: string): string {
  return `${id[0]}-${id.slice(1, 7)}-${id.slice(7)}`;
}

/**
 * Formats National ID with spaces
 */
export function formatIdWithSpaces(id: string): string {
  return `${id[0]} ${id.slice(1, 7)} ${id.slice(7)}`;
}

/**
 * Estimates card issue and expiry dates
 */
export interface CardDates {
  issueDate: Date;
  expiryDate: Date;
  isExpired: boolean;
  isValid: boolean;
}

export function calculateCardDates(birthDate: Date): CardDates {
  const issueYear = birthDate.getFullYear() + VALIDATION_RULES.STANDARD_ISSUE_AGE;
  const issueDate = new Date(
    issueYear,
    birthDate.getMonth(),
    birthDate.getDate()
  );

  const expiryDate = new Date(
    issueDate.getFullYear() + VALIDATION_RULES.CARD_VALIDITY_YEARS,
    issueDate.getMonth(),
    issueDate.getDate()
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return {
    issueDate,
    expiryDate,
    isExpired: expiryDate < today,
    isValid: expiryDate >= today,
  };
}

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

export function createRegionFlags(regionKey: string): RegionFlags {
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
