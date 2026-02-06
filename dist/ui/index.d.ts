/**
 * Egyptian National ID Parser - Console UI Renderer
 * @module ui
 */
import { ParsedNationalID, ValidationError } from '../types';
/**
 * Renders error to console
 */
export declare function renderError(error: ValidationError): void;
/**
 * Renders parsed National ID data to console
 */
export declare function renderConsole(data: ParsedNationalID): void;
/**
 * Main UI handler that renders either data or error
 */
export declare function render(result: {
    success: boolean;
    data?: ParsedNationalID;
    error?: ValidationError;
}): void;
//# sourceMappingURL=index.d.ts.map