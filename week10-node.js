import fs from 'node:fs/promises';
import { createSummary } from './week10-summary.js';

async function mainFunction() {
  try {

    const rawData = await fs.readFile('./input.json', 'utf8');
    const UserData = JSON.parse(rawData);
    const summary = await createSummary(UserData);

    await fs.writeFile('./summary.md', summary, 'utf8');

    console.log('Saved summary to file successfully!');
  } catch (error) {
    console.error('Error processing file: Make sure the file exist', error);
  }
}

mainFunction();