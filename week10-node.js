import fs from 'node:fs/promises';
import { createSummary } from './week10-summary.js';
import chalk from 'chalk';

async function mainFunction() {
  try {

    const rawData = await fs.readFile('./input.json', 'utf8');
    const UserData = JSON.parse(rawData);
    const summary = await createSummary(UserData);

    await fs.writeFile('./summary.md', summary, 'utf8');

    console.log(chalk.green('Saved summary to file successfully!'));
  } catch (error) {
    console.error(chalk.redBright('Error processing file: Make sure the file exist', error));
  }
}

mainFunction();