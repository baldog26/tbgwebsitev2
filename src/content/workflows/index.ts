import type { WorkflowInput } from "../types";
import leadFollowUp from "./lead-follow-up";
import clientOnboarding from "./client-onboarding";
import mondayBriefing from "./monday-briefing";
import contentSystem from "./content-system";
import hrPeoplePortal from "./hr-people-portal";
import employeeOnboarding from "./employee-onboarding";
import weeklyNewsletter from "./weekly-newsletter";
import emailProgram from "./email-program";
import mapWhatWaits from "./map-what-waits";
import firstAiWorkflow from "./first-ai-workflow";
import founderLedSales from "./founder-led-sales";
import wellnessFrontDesk from "./wellness-front-desk";
import clickupWorkspace from "./clickup-workspace";
import invoiceReminders from "./invoice-reminders";
import meetingPrepBrief from "./meeting-prep-brief";
import weeklyAdsReport from "./weekly-ads-report";
import sopFromARecording from "./sop-from-a-recording";
import googleReviewRequests from "./google-review-requests";
import meetingNoShowReminders from "./meeting-no-show-reminders";

/**
 * The Workflow Library, in hub order.
 * Add a file in this folder, then import it here. See README.md.
 */
export const workflows: WorkflowInput[] = [
  leadFollowUp,
  clientOnboarding,
  mondayBriefing,
  contentSystem,
  hrPeoplePortal,
  employeeOnboarding,
  weeklyNewsletter,
  emailProgram,
  mapWhatWaits,
  firstAiWorkflow,
  founderLedSales,
  wellnessFrontDesk,
  clickupWorkspace,
  invoiceReminders,
  meetingPrepBrief,
  weeklyAdsReport,
  sopFromARecording,
  googleReviewRequests,
  meetingNoShowReminders,
];
