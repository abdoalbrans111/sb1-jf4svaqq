"use strict";
/**
 * Egyptian National ID Parser - Main Parser Module
 * @module parser
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.NationalIDParser = void 0;
exports.parseNationalID = parseNationalID;
exports.safeParseNationalID = safeParseNationalID;
const constants_1 = require("../constants");
const extractor_1 = require("../extractor");
const validation_1 = require("../validation");
const utils_1 = require("../utils");
/**
 * Main National ID Parser Class
 */
class NationalIDParser {
    /**
     * Parses Egyptian National ID and extracts all information
     *
     * @param nationalId - The 14-digit Egyptian National ID
     * @returns Parsed ID data with all derived information
     * @throws {NationalIDValidationError} If validation fails
     */
    static parse(nationalId) {
        // Step 1: Extract and validate data from ID
        const extractedData = (0, extractor_1.getDataFromId)(nationalId);
        // Step 2: Build the complete parsed object
        return this.buildParsedData(nationalId.trim(), extractedData);
    }
    /**
     * Safe parse that returns a result object instead of throwing
     */
    static safeParse(nationalId) {
        try {
            const data = this.parse(nationalId);
            return { success: true, data };
        }
        catch (error) {
            if (error instanceof validation_1.NationalIDValidationError) {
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
    static buildParsedData(originalId, extracted) {
        const { birthDate, governorateCode, genderCode, serialNumber, checkDigit, centuryCode } = extracted;
        // Calculate age details
        const ageDetails = (0, utils_1.calculateAgeDetails)(birthDate);
        // Get zodiac sign
        const zodiac = (0, utils_1.getZodiacSign)(birthDate.getDate(), birthDate.getMonth() + 1);
        // Get day of week
        const dayOfWeek = (0, utils_1.getDayOfWeek)(birthDate);
        // Get governorate data
        const governorate = constants_1.GOVERNORATES[governorateCode];
        // Get gender
        const gender = parseInt(genderCode, 10) % 2 === 0 ? constants_1.GENDERS.female : constants_1.GENDERS.male;
        // Get region data
        const regionKey = governorate.region;
        const regionData = constants_1.REGIONS[regionKey];
        const regionFlags = (0, utils_1.createRegionFlags)(regionKey);
        // Calculate card dates
        const cardDates = (0, utils_1.calculateCardDates)(birthDate);
        // Build the final object
        return {
            nationalId: originalId,
            birth: {
                date: (0, utils_1.formatDate)(birthDate),
                year: birthDate.getFullYear(),
                month: (0, utils_1.pad)(birthDate.getMonth() + 1),
                day: (0, utils_1.pad)(birthDate.getDate()),
                dayName: dayOfWeek,
                age: ageDetails.age,
                daysToNextBirthday: ageDetails.daysToNextBirthday,
                isAdult: ageDetails.isAdult,
                zodiac: zodiac,
                generation: (0, utils_1.getGeneration)(birthDate.getFullYear()),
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
                estimatedIssue: (0, utils_1.formatDate)(cardDates.issueDate),
                estimatedExpiry: (0, utils_1.formatDate)(cardDates.expiryDate),
                isExpired: cardDates.isExpired,
                isValid: cardDates.isValid,
            },
            meta: {
                serial: serialNumber,
                checkDigit: checkDigit,
                century: centuryCode === '2' ? '1900s' : '2000s',
            },
            formatting: {
                dashed: (0, utils_1.formatIdWithDashes)(originalId),
                spaced: (0, utils_1.formatIdWithSpaces)(originalId),
            },
        };
    }
}
exports.NationalIDParser = NationalIDParser;
/**
 * Convenience function for parsing (delegates to NationalIDParser.parse)
 */
function parseNationalID(nationalId) {
    return NationalIDParser.parse(nationalId);
}
/**
 * Convenience function for safe parsing (delegates to NationalIDParser.safeParse)
 */
function safeParseNationalID(nationalId) {
    return NationalIDParser.safeParse(nationalId);
}
//# sourceMappingURL=index.js.map