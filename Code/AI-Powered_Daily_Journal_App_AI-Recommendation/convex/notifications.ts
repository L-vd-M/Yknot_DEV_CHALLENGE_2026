// convex/notifications.ts
// Internal action for sending daily journal reminders.
// - sendDailyReminder: fetches users who haven't journalled today,
//   then emails them via Resend (or push via OneSignal).
// See Stack_Setup_Guide.md Section 7C for Resend implementation.
