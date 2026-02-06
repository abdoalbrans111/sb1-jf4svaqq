/**
 * Egyptian National ID Parser - Type Definitions
 * @module types
 */
export interface Gender {
    en: string;
    ar: string;
}
export interface Region {
    en: string;
    ar: string;
}
export interface Governorate {
    en: string;
    ar: string;
    region: string;
}
export interface ZodiacSign {
    name: string;
    ar: string;
    icon: string;
    cutoff: number;
}
export interface BirthProfile {
    date: string;
    year: number;
    month: string;
    day: string;
    dayName: string;
    age: number;
    daysToNextBirthday: number;
    isAdult: boolean;
    zodiac: ZodiacSign;
    generation: string;
}
export interface GovernorateData {
    code: string;
    en: string;
    ar: string;
    region: string;
}
export interface RegionData {
    en: string;
    ar: string;
    isGreaterCairo: boolean;
    isDelta: boolean;
    isLowerEgypt: boolean;
    isUpperEgypt: boolean;
    isCoastal: boolean;
    isSinai: boolean;
    isAbroad: boolean;
}
export interface CardStatus {
    estimatedIssue: string;
    estimatedExpiry: string;
    isExpired: boolean;
    isValid: boolean;
}
export interface MetaData {
    serial: string;
    checkDigit: string;
    century: string;
}
export interface Formatting {
    dashed: string;
    spaced: string;
}
export interface ParsedNationalID {
    nationalId: string;
    birth: BirthProfile;
    gender: Gender;
    governorate: GovernorateData;
    region: RegionData;
    card: CardStatus;
    meta: MetaData;
    formatting: Formatting;
}
export interface ValidationError {
    code: string;
    message: string;
    field?: string;
    value?: any;
}
export interface ExtractedIDData {
    centuryCode: string;
    yearDigits: string;
    monthDigits: string;
    dayDigits: string;
    governorateCode: string;
    serialNumber: string;
    genderCode: string;
    checkDigit: string;
    fullYear: number;
    birthDate: Date;
}
export type ValidationResult = {
    success: true;
    data: ExtractedIDData;
} | {
    success: false;
    error: ValidationError;
};
export type ParseResult = {
    success: true;
    data: ParsedNationalID;
} | {
    success: false;
    error: ValidationError;
};
//# sourceMappingURL=index.d.ts.map