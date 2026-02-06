/**
 * Egyptian National ID Parser - Main Execution File
 * 
 * This file demonstrates usage of the National ID Parser
 */

import { NationalIDParser } from './parser';
import { render } from './ui';

/**
 * Main execution function
 */
function main(): void {
  // For Node.js environment, use readline
  if (typeof (globalThis as any).window === 'undefined') {
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    console.log('\n🇪🇬 Egyptian National ID Parser - Professional Edition\n');
    
    rl.question('🆔 من فضلك أدخل الرقم القومي (14 رقم): ', (inputID: string) => {
      if (inputID) {
        const result = NationalIDParser.safeParse(inputID.trim());
        render(result);
      } else {
        console.log('❌ No input provided');
      }
      
      rl.close();
    });
  }
  // For browser environment, use prompt
  else {
    const inputID = (globalThis as any).prompt('🆔 من فضلك أدخل الرقم القومي (14 رقم):');
    
    if (inputID) {
      const result = NationalIDParser.safeParse(inputID.trim());
      render(result);
    } else {
      console.log('❌ No input provided');
    }
  }
}

// Run the main function
main();
