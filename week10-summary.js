export async function createSummary(UserData) {
  let numOfUsers = `There are ${UserData.length} users.\n`;
  let userDetails = [0];

  for (let i = 0; i < UserData.length; i++) {
    const user = UserData[i];
    const interestsList = Array.isArray(user.interests) ? user.interests.join(', ') : user.interests;

    const detail = `## User ${i + 1}: ${user.name}\n` +
      `- **Age:** ${user.age}\n` +
      `- **Occupation:** ${user.occupation}\n` +
      `- **Interests:** ${interestsList}\n`;

    userDetails.push(detail);
  }
  const userSummary = `# User Summary Report\n\n${numOfUsers}\n` + userDetails.join('\n');
  return userSummary;
}