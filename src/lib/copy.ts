export const DISCLAIMER =
  "Course Minute stores a course title, the whole minutes that course requires, and the whole minutes logged in sessions. COURSE_PCT files done divided by required as a whole percent. The percent inside the sentence is capped at 100. The raw sum of logged minutes is stored even when it passes the requirement. Course Minute does not issue certificates, connect to a learning system, send email, or take payment. The courseEnabled flag only turns that filing job on or off.";

export const FAQ: Array<[string, string]> = [
  [
    "What does COURSE_PCT file?",
    "It files the logged minutes divided by the required minutes, times 100, rounded to a whole percent. The sentence looks like 45 of 60, 75 percent.",
  ],
  [
    "Why does the sentence stop at 100?",
    "A course that has been sat for longer than it requires is still complete in the sentence. Fifty-five logged against forty required files as 55 of 40, 100 percent. The raw sum 55 stays stored, and the uncapped whole percent stays stored beside it.",
  ],
  [
    "What is the raw sum?",
    "The raw sum is every logged session minute added together. It is written on the course as soon as a session is saved. It is not trimmed when it passes the required minutes.",
  ],
  [
    "What does courseEnabled do?",
    "On, a due COURSE_PCT job writes the sentence and the percents. Off, the job writes an audit line that says it skipped, and the sentence stays as it was. Sessions can still be logged, and the raw sum still updates.",
  ],
  [
    "Who can edit roles?",
    "Only an admin. A staff account cannot change a role and cannot delete a user. Those server actions refuse the request even if the form is altered.",
  ],
  [
    "Does a filed line certify someone?",
    "No. The line is a record of minutes typed into this ledger. It is not a licence, a qualification, or proof that a talk was delivered well.",
  ],
  [
    "Can I export the ledger?",
    "Yes. The desk downloads a CSV of the courses you can see, and a second CSV of the sessions. Nothing is emailed.",
  ],
  [
    "Is there a checkout?",
    "No. Pricing on the public site is a list of what each desk includes. This install does not charge a card.",
  ],
];

export function bandLabel(filing: string, filedPercent: number | null, overRequired: boolean) {
  if (!filing) return "Unfiled";
  if (overRequired) return "Past the minute";
  if (filedPercent === 100) return "Minute met";
  return "Still short";
}
