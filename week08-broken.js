// week08-broken.js — a marks report for a class.
//
// This program is meant to print each student's average and grade, then say how
// many students there were. It does not. There are SEVEN bugs in here.
//
// Some of them crash. Some of them are worse than crashing: they give you a
// confident, wrong answer. Find all seven, fix them, and write up each one in
// your README — symptom, line, cause, fix, and how you would prevent it.
//
// Do not rewrite the file from scratch. The skill is finding what is wrong with
// code that already exists, because that is what the job is.
//
// How it is meant to behave — use these to decide what "fixed" means:
//   - A student with no scores yet has an average of 0.
//   - The report ends with the count and the word, like "5 students".
//   - addBonus receives bonuses typed into a form, so `bonus` may be text like
//     "5". Fix addBonus itself so it copes with text — converting only at the
//     line that calls it is not enough.
//   - Some students have no name on record. shout() must cope with that. Do not
//     edit the data — real data is like this.
//   - Keep the function names as they are; the checker calls them by name.

const PASS_MARK = 50;

// The bonus someone typed in. Run `node week08-broken.js 7` to try another one.
const typedBonus = process.argv[2] ?? "5";

const students = [
  { name: "Ama", scores: [72, 65, 80] },
  { name: "Kofi", scores: [45, 38, 52] },
  { name: "Esi", scores: [91, 88, 95] },
  { name: "Yaw", scores: [] },
  { scores: [60, 70] },
];

function average(scores) {
  if (scores.length === 0) {return 0;}

  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}
console.log(average(students.scores))

function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 65) {
    return "B";
  } else if (score >= PASS_MARK) {
    return "C";
  } else {
    return "F";
  }
}

function hasPassed(score) {
  if (score = PASS_MARK) {
    return true;
  }
  return score > PASS_MARK;
}

function addBonus(score, bonus) {
  return score + bonus;
}

function shout(name) {
  return name.toUpperCase();
}

function report(list) {
  const lines = [];
  for (const student of list) {
    const avg = average(student.scores);
    lines.push(`${shout(student.name)}: ${avg} (${getGrade(avg)})`);
  }
  const count = lines.length;
  count = count + " students";
  return lines.join("\n") + "\n" + count;
}

console.log(report(students));
console.log(`Ama with a ${typedBonus} mark bonus:`, addBonus(72, typedBonus));
console.log("Did 50 pass?", hasPassed(50));
