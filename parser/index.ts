/**
 * Egyptian National ID Parser - Main Parser Module
 * @module parser
 */

import { ParsedNationalID, ParseResult, ExtractedIDData } from '../types';
import { GENDERS, GOVERNORATES, REGIONS } from '../constants';
import { getDataFromId } from '../extractor';
import { NationalIDValidationError } from '../validation';
import {
  pad,
  formatDate,
  getZodiacSign,
  getGeneration,
  calculateAgeDetails,
  getDayOfWeek,
  formatIdWithDashes,
  formatIdWithSpaces,
  calculateCardDates,
  createRegionFlags,
} from '../utils';

/**
 * Main National ID Parser Class
 */
export class NationalIDParser {
  /**
   * Parses Egyptian National ID and extracts all information
   * 
   * @param nationalId - The 14-digit Egyptian National ID
   * @returns Parsed ID data with all derived information
   * @throws {NationalIDValidationError} If validation fails
   */
  static parse(nationalId: any): ParsedNationalID {
    // Step 1: Extract and validate data from ID
    const extractedData = getDataFromId(nationalId);

    // Step 2: Build the complete parsed object
    return this.buildParsedData(nationalId.trim(), extractedData);
  }

  /**
   * Safe parse that returns a result object instead of throwing
   */
  static safeParse(nationalId: any): ParseResult {
    try {
      const data = this.parse(nationalId);
      return { success: true, data };
    } catch (error) {
      if (error instanceof NationalIDValidationError) {
        return { success: false, error: error.toJSON() };
      }

      return {
        success: false,
        error: {
          code: 'ERR_UNKNOWN',
          message: error instanceof Error ? error.message : 'An unknown error occurred',
        },
      };
    }
  }

  /**
   * Builds the complete parsed data structure from extracted data
   */
  private static buildParsedData(
    originalId: string,
    extracted: ExtractedIDData
  ): ParsedNationalID {
    const { birthDate, governorateCode, genderCode, serialNumber, checkDigit, centuryCode } =
      extracted;

    // Calculate age details
    const ageDetails = calculateAgeDetails(birthDate);

    // Get zodiac sign
    const zodiac = getZodiacSign(birthDate.getDate(), birthDate.getMonth() + 1);

    // Get day of week
    const dayOfWeek = getDayOfWeek(birthDate);

    // Get governorate data
    const governorate = GOVERNORATES[governorateCode];

    // Get gender
    const gender = parseInt(genderCode, 10) % 2 === 0 ? GENDERS.female : GENDERS.male;

    // Get region data
    const regionKey = governorate.region;
    const regionData = REGIONS[regionKey];
    const regionFlags = createRegionFlags(regionKey);

    // Calculate card dates
    const cardDates = calculateCardDates(birthDate);

    // Build the final object
    return {
      nationalId: originalId,
      birth: {
        date: formatDate(birthDate),
        year: birthDate.getFullYear(),
        month: pad(birthDate.getMonth() + 1),
        day: pad(birthDate.getDate()),
        dayName: dayOfWeek,
        age: ageDetails.age,
        daysToNextBirthday: ageDetails.daysToNextBirthday,
        isAdult: ageDetails.isAdult,
        zodiac: zodiac,
        generation: getGeneration(birthDate.getFullYear()),
      },
      gender: gender,
      governorate: {
        code: governorateCode,
        ...governorate,
      },
      region: {
        en: regionData.en,
        ar: regionData.ar,
        ...regionFlags,
      },
      card: {
        estimatedIssue: formatDate(cardDates.issueDate),
        estimatedExpiry: formatDate(cardDates.expiryDate),
        isExpired: cardDates.isExpired,
        isValid: cardDates.isValid,
      },
      meta: {
        serial: serialNumber,
        checkDigit: checkDigit,
        century: centuryCode === '2' ? '1900s' : '2000s',
      },
      formatting: {
        dashed: formatIdWithDashes(originalId),
        spaced: formatIdWithSpaces(originalId),
      },
    };
  }
}

/**
 * Convenience function for parsing (delegates to NationalIDParser.parse)
 */
export function parseNationalID(nationalId: any): ParsedNationalID {
  return NationalIDParser.parse(nationalId);
}

/**
 * Convenience function for safe parsing (delegates to NationalIDParser.safeParse)
 */
export function safeParseNationalID(nationalId: any): ParseResult {
  return NationalIDParser.safeParse(nationalId);
}
