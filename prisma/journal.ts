export const POSTS = [
  {
    slug: "whole-minutes",
    title: "Count a course in whole minutes",
    excerpt: "A course in this ledger is a title plus the minutes it requires. Sessions add whole minutes. Fractions are not a field.",
    authorName: "Helen Voss",
    published: true,
    publishedAt: new Date("2026-11-06T12:00:00.000Z"),
    content: `A safety briefing that is supposed to last an hour is stored as 60, not as 1.0 hour and not as a module. The required number is a whole minute count from 1 to 600. A logged sitting is a whole minute count from 1 to 240. The person at the desk types those numbers. The ledger does not infer them from a clock.

That choice keeps the sentence readable. Forty-five logged against sixty required is 45 of 60, 75 percent. There is no remainder to explain, because both inputs were already whole and 45 divided by 60 lands on a whole percent.

If a sitting really was twenty and a half minutes, the person logging it chooses 20 or 21 before saving. Course Minute will not store the half. The raw sum is the total of the choices that were saved, and that total is what COURSE_PCT divides.

The open day on the course is the day the requirement was written down. Session days can differ. Two sittings, 25 on one day and 20 on another, are still one raw sum.`,
  },
  {
    slug: "the-hundred-cap",
    title: "Why the sentence stops at 100",
    excerpt: "The percent inside the filed sentence is capped at 100. The raw sum of logged minutes is stored without that cap.",
    authorName: "Helen Voss",
    published: true,
    publishedAt: new Date("2026-11-18T12:00:00.000Z"),
    content: `Divide the raw sum by the required minutes, multiply by 100, and round to a whole number. If that number is 100 or less, it goes in the sentence. If it is higher, the sentence still says 100, and the higher number is kept beside the course as the uncapped percent.

Safety briefing is the plain case. Required 60, sessions 25 and 20, raw sum 45, sentence 45 of 60, 75 percent. Nothing is capped because 75 is already under 100.

Night shift handover is the other case, once its job runs. Required 40, sessions 25 and 30, raw sum 55. The uncapped whole percent is 138. The sentence is 55 of 40, 100 percent. The 55 remains the stored sum. The copper bar draws that sum past the required tick so the cap is visible instead of hidden.

A course that lands exactly on its minutes, such as 15 of 15, files 100 percent and is not marked past the minute. Past the minute means the raw sum is greater than the requirement, not merely that the sentence says 100.`,
  },
  {
    slug: "course-enabled",
    title: "What courseEnabled turns off",
    excerpt: "The flag does not hide a course. It decides whether COURSE_PCT is allowed to write the sentence.",
    authorName: "Marcus Hale",
    published: true,
    publishedAt: new Date("2026-11-22T12:00:00.000Z"),
    content: `courseEnabled lives in settings. On, a due COURSE_PCT job writes the capped percent, the uncapped percent, and the sentence, and it stores the raw sum again from the sessions. Off, the same job writes an audit line that says it skipped. The previous sentence stays where it was.

Sessions can still be logged while the flag is off. Saving a session updates the raw sum immediately, before any job runs. That is deliberate. The minutes a person typed should not wait on a sentence, and they should not be trimmed to the requirement.

The flag does not block a room, mute a phone, or mark someone absent. It does not send email. Notices inside the app are written only when a sentence actually changes and the account asked for them.

Staff and admins can flip the flag from the office. Members can read the current state on the guide. A skipped job is still a completed job, with the skip written in the result, so the queue does not look empty when someone chose to pause filing.`,
  },
  {
    slug: "logging-a-session",
    title: "How to log a session without inventing a fraction",
    excerpt: "Pick the day, type the whole minutes, and add a short note about what was sat. The raw sum moves at once.",
    authorName: "Priya Sen",
    published: true,
    publishedAt: new Date("2026-12-02T12:00:00.000Z"),
    content: `Open the course and use the session form under the sittings. The day cannot be in the future. The minutes have to be a whole number of at least 1. A note such as “Walk the exits” is enough. You do not need a paragraph.

After save, the course shows the new raw sum even if the sentence is still the old one. COURSE_PCT is queued. Until someone runs due jobs, the sentence may lag the sum. That lag is the difference between a stored total and a filed line. Both numbers are on the course page, so you can see which one is waiting.

Removing a session subtracts those minutes from the raw sum and queues the job again. Editing a session does the same. The required minutes do not change unless you edit the course itself.

If the new raw sum would pass 2400 minutes, the save is refused. That ceiling is there to stop a mistyped year from landing in the ledger. It is not a judgement about how long training may last in the yard.`,
  },
  {
    slug: "yard-hut-notes",
    title: "Notes from the north yard hut",
    excerpt: "A draft about where the safety briefing is sat, kept off the public journal until the wording is settled.",
    authorName: "Priya Sen",
    published: false,
    publishedAt: new Date("2026-12-04T12:00:00.000Z"),
    content: `The north yard hut holds the safety briefing. The seeded ledger uses that place and the sponsor Site induction. This draft is for the office to edit. It is not published, so the public journal does not list it.

When the wording is ready, publishing is a checkbox on the post. The public page reads only published rows. A draft can sit here as long as it needs to.

Nothing in this note changes the filed line. Safety briefing remains 45 of 60, 75 percent until someone logs another session and the job runs.`,
  },
];
