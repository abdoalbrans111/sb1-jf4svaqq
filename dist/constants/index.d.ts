/**
 * Egyptian National ID Parser - Constants & Configuration
 * @module constants
 */
import { Gender, Region, ZodiacSign, Governorate } from '../types';
export declare const GENDERS: Record<string, Gender>;
export declare const REGIONS: Record<string, Region>;
export declare const ZODIAC_SIGNS: readonly ZodiacSign[];
export declare const GOVERNORATES: Record<string, Governorate>;
export declare const VALIDATION_RULES: Readonly<{
    ID_LENGTH: 14;
    MIN_CENTURY_CODE: 2;
    MAX_CENTURY_CODE: 3;
    MIN_MONTH: 1;
    MAX_MONTH: 12;
    MIN_DAY: 1;
    MAX_DAY: 31;
    MIN_YEAR_1900: 1900;
    MAX_YEAR_2099: 2099;
    LEGAL_AGE: 16;
    CARD_VALIDITY_YEARS: 7;
    STANDARD_ISSUE_AGE: 16;
}>;
export declare const ERROR_CODES: Readonly<{
    EMPTY_INPUT: "ERR_1001";
    NULL_INPUT: "ERR_1002";
    INVALID_TYPE: "ERR_1003";
    INVALID_LENGTH: "ERR_1004";
    NON_NUMERIC: "ERR_1005";
    INVALID_FORMAT: "ERR_2001";
    INVALID_CENTURY_CODE: "ERR_2002";
    INVALID_MONTH: "ERR_2003";
    INVALID_DAY: "ERR_2004";
    INVALID_GOVERNORATE_CODE: "ERR_2005";
    INVALID_DATE: "ERR_3001";
    FUTURE_DATE: "ERR_3002";
    DATE_TOO_OLD: "ERR_3003";
    IMPOSSIBLE_DATE: "ERR_3004";
    MONTH_DAY_MISMATCH: "ERR_3005";
    PERSON_TOO_OLD: "ERR_4001";
    PERSON_NOT_BORN: "ERR_4002";
    INVALID_SERIAL: "ERR_4003";
}>;
//# sourceMappingURL=index.d.ts.map