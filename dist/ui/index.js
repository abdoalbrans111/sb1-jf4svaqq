"use strict";
/**
 * Egyptian National ID Parser - Console UI Renderer
 * @module ui
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderError = renderError;
exports.renderConsole = renderConsole;
exports.render = render;
/**
 * Formats a boolean value as Yes/No with emoji
 */
function yesNo(value) {
    return value ? '✅ Yes' : '❌ No';
}
/**
 * Renders error to console
 */
function renderError(error) {
    console.error(`
==============================================================
  ❌ VALIDATION ERROR
==============================================================

Error Code:    ${error.code}
Error Message: ${error.message}
${error.field ? `Field:         ${error.field}` : ''}
${error.value !== undefined ? `Value:         ${JSON.stringify(error.value)}` : ''}

==============================================================
`);
}
/**
 * Renders parsed National ID data to console
 */
function renderConsole(data) {
    console.log(`
==============================================================
  🇪🇬 EGYPTIAN ID PARSER - PROFESSIONAL EDITION
==============================================================

🆔 National ID: [ ${data.formatting.spaced} ]

📅 BIRTH PROFILE
-----------------------------------
 Birth Date:   ${data.birth.date}
 Day of Week:  ${data.birth.dayName}  ✨
 Birth Year:   ${data.birth.year}
 Birth Month:  ${data.birth.month}
 Birth Day:    ${data.birth.day}
 Age:          ${data.birth.age} Years
 Next B-Day:   in ${data.birth.daysToNextBirthday} days
 Zodiac:       ${data.birth.zodiac.icon} ${data.birth.zodiac.name} (${data.birth.zodiac.ar})
 Generation:   ${data.birth.generation}

👤 PERSONAL IDENTITY
-----------------------------------
 Gender:       ${data.gender.en} / ${data.gender.ar}
 Legal Adult:  ${yesNo(data.birth.isAdult)}

📍 LOCATION DATA
-----------------------------------
 Gov Code:     ${data.governorate.code}
 Governorate:  ${data.governorate.en} (${data.governorate.ar})
 Region:       ${data.region.en} (${data.region.ar})
 
 Geographic Flags:
 - Upper Egypt:   ${yesNo(data.region.isUpperEgypt)}
 - Lower Egypt:   ${yesNo(data.region.isLowerEgypt)}
 - Greater Cairo: ${yesNo(data.region.isGreaterCairo)}
 - Delta:         ${yesNo(data.region.isDelta)}
 - Coastal:       ${yesNo(data.region.isCoastal)}
 - Sinai:         ${yesNo(data.region.isSinai)}
 - Abroad:        ${yesNo(data.region.isAbroad)}

💳 CARD STATUS (ESTIMATED)
-----------------------------------
 Est. Issue:   ${data.card.estimatedIssue}
 Est. Expiry:  ${data.card.estimatedExpiry}
 Status:       ${data.card.isExpired ? '🔴 EXPIRED' : '🟢 VALID'}

📄 TECHNICAL DETAILS
-----------------------------------
 Century:      ${data.meta.century}
 Serial No:    ${data.meta.serial}
 Check Digit:  ${data.meta.checkDigit}
 
 Formatted IDs:
 - Dashed:     ${data.formatting.dashed}
 - Spaced:     ${data.formatting.spaced}

==============================================================
`);
}
/**
 * Main UI handler that renders either data or error
 */
function render(result) {
    if (result.success && result.data) {
        renderConsole(result.data);
    }
    else if (!result.success && result.error) {
        renderError(result.error);
    }
    else {
        console.error('Unknown render state');
    }
}
//# sourceMappingURL=index.js.map