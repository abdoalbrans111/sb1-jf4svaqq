/**
 * Egyptian National ID Parser - Data Extraction Module
 * @module extractor
 */

import { ExtractedIDData } from '../types';
import { validateNationalID } from '../validation';

/**
 * Extracts and validates data from Egyptian National ID
 * This function is responsible for breaking down the national ID
 * and retrieving all embedded information
 * 
 * @param nationalId - The 14-digit Egyptian National ID
 * @returns Extracted and validated ID data
 * @throws {NationalIDValidationError} If validation fails
 */
export function getDataFromId(nationalId: any): ExtractedIDData {
  // Delegate to validation module which performs extraction as part of validation
  return validateNationalID(nationalId);
}
