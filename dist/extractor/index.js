"use strict";
/**
 * Egyptian National ID Parser - Data Extraction Module
 * @module extractor
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDataFromId = getDataFromId;
const validation_1 = require("../validation");
/**
 * Extracts and validates data from Egyptian National ID
 * This function is responsible for breaking down the national ID
 * and retrieving all embedded information
 *
 * @param nationalId - The 14-digit Egyptian National ID
 * @returns Extracted and validated ID data
 * @throws {NationalIDValidationError} If validation fails
 */
function getDataFromId(nationalId) {
    // Delegate to validation module which performs extraction as part of validation
    return (0, validation_1.validateNationalID)(nationalId);
}
//# sourceMappingURL=index.js.map