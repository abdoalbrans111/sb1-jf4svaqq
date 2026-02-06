"use strict";
/**
 * Egyptian National ID Parser - Main Execution File
 *
 * This file demonstrates usage of the National ID Parser
 */
Object.defineProperty(exports, "__esModule", { value: true });
const parser_1 = require("./parser");
const ui_1 = require("./ui");
/**
 * Main execution function
 */
function main() {
    // For Node.js environment, use readline
    if (typeof globalThis.window === 'undefined') {
        const readline = require('readline');
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        console.log('\n🇪🇬 Egyptian National ID Parser - Professional Edition\n');
        rl.question('🆔 من فضلك أدخل الرقم القومي (14 رقم): ', (inputID) => {
            if (inputID) {
                const result = parser_1.NationalIDParser.safeParse(inputID.trim());
                (0, ui_1.render)(result);
            }
            else {
                console.log('❌ No input provided');
            }
            rl.close();
        });
    }
    // For browser environment, use prompt
    else {
        const inputID = globalThis.prompt('🆔 من فضلك أدخل الرقم القومي (14 رقم):');
        if (inputID) {
            const result = parser_1.NationalIDParser.safeParse(inputID.trim());
            (0, ui_1.render)(result);
        }
        else {
            console.log('❌ No input provided');
        }
    }
}
// Run the main function
main();
//# sourceMappingURL=main.js.map