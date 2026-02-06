/**
 * Egyptian National ID Parser - Main Parser Module
 * @module parser
 */
import { ParsedNationalID, ParseResult } from '../types';
/**
 * Main National ID Parser Class
 */
export declare class NationalIDParser {
    /**
     * Parses Egyptian National ID and extracts all information
     *
     * @param nationalId - The 14-digit Egyptian National ID
     * @returns Parsed ID data with all derived information
     * @throws {NationalIDValidationError} If validation fails
     */
    static parse(nationalId: any): ParsedNationalID;
    /**
     * Safe parse that returns a result object instead of throwing
     */
    static safeParse(nationalId: any): ParseResult;
    /**
     * Builds the complete parsed data structure from extracted data
     */
    private static buildParsedData;
}
/**
 * Convenience function for parsing (delegates to NationalIDParser.parse)
 */
export declare function parseNationalID(nationalId: any): ParsedNationalID;
/**
 * Convenience function for safe parsing (delegates to NationalIDParser.safeParse)
 */
export declare function safeParseNationalID(nationalId: any): ParseResult;
//# sourceMappingURL=index.d.ts.map