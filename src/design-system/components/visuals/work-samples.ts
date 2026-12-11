import { Activity, BookOpen, CalendarDays, ClipboardList, FileCheck2, Layers, Mail, Users, Video, type LucideIcon } from "lucide-react";

/**
 * Sample workspaces for the case study visuals, ported from WorkSampleApp on the Lovable site.
 * All screen records are fictional. Sourced case results stay outside the app replica.
 */
export type CaseVisualId = "construction" | "training" | "creator" | "supplement" | "newsletter";
export type ScreenTable = { label: string; icon: LucideIcon; columns: string[]; rows: string[][] };
export type SampleWorkspace = { brand: string; product: string; title: string; subtitle: string; kpis: Array<[string, string, string]>; tables: ScreenTable[] };

export const workspaces: Record<CaseVisualId, SampleWorkspace> = {
  construction: {
    brand: "Cedarline Works", product: "People portal", title: "People overview", subtitle: "Requests, site hours and new-starter paperwork.",
    kpis: [["Pending requests", "3", "Ready for review"], ["Hours submitted", "128", "Current sample week"], ["New starters", "2", "Documents in progress"], ["Documents signed", "7", "Filed in the library"]],
    tables: [
      { label: "Time off", icon: CalendarDays, columns: ["Employee", "Request", "Dates", "Hours", "Status"], rows: [["Avery Lane", "Personal leave", "Jun 12", "8", "Pending"], ["Morgan Reed", "Vacation", "Jun 16 to 17", "16", "Approved"], ["Taylor Finch", "Vacation", "Jun 20", "8", "Pending"], ["Jamie Vale", "Personal leave", "Jun 23", "4", "Approved"]] },
      { label: "Timesheets", icon: ClipboardList, columns: ["Employee", "Job site", "Week ending", "Hours", "Status"], rows: [["Avery Lane", "West yard", "Jun 13", "32", "Verified"], ["Morgan Reed", "Lake project", "Jun 13", "36", "Pending"], ["Taylor Finch", "West yard", "Jun 13", "28", "Verified"], ["Jamie Vale", "Lake project", "Jun 13", "32", "Verified"]] },
      { label: "Documents", icon: FileCheck2, columns: ["Employee", "Document", "Assigned", "Owner", "Status"], rows: [["Quinn Ash", "Safety orientation", "Jun 09", "People team", "Signed"], ["Riley Moss", "Policy acknowledgment", "Jun 10", "People team", "Pending"], ["Quinn Ash", "Equipment handoff", "Jun 09", "Site lead", "Signed"], ["Riley Moss", "Emergency contact form", "Jun 10", "People team", "Pending"]] },
    ],
  },
  training: {
    brand: "Northstar Learning", product: "Program workspace", title: "Program dashboard", subtitle: "One place for live sessions, course progress and membership.",
    kpis: [["Active learners", "24", "Across sample programs"], ["Course completion", "62%", "Current learning path"], ["Next live session", "Jun 18", "Decision practice lab"], ["Questions to review", "4", "Community discussions"]],
    tables: [
      { label: "Learners", icon: Users, columns: ["Learner", "Program", "Progress", "Last active", "Status"], rows: [["Rowan Ellis", "Lead with clarity", "6 of 8 lessons", "Today", "Active"], ["Drew Arden", "Lead with clarity", "4 of 8 lessons", "Yesterday", "Active"], ["Alex Wren", "Decision practice", "2 of 8 lessons", "Today", "Active"], ["Sage Brook", "Decision practice", "0 of 8 lessons", "Jun 10", "Invited"]] },
      { label: "Live sessions", icon: Video, columns: ["Session", "Host", "Date", "Attending", "Status"], rows: [["Decision practice lab", "Rowan Ellis", "Jun 18", "12", "Scheduled"], ["Team feedback clinic", "Drew Arden", "Jun 25", "9", "Scheduled"], ["Foundations workshop", "Alex Wren", "Jun 04", "14", "Complete"]] },
      { label: "Membership", icon: Layers, columns: ["Member", "Access", "Joined", "Next check-in", "Status"], rows: [["Rowan Ellis", "Team library", "May 08", "Jun 18", "Active"], ["Drew Arden", "Individual library", "May 12", "Jun 25", "Active"], ["Sage Brook", "Individual library", "Jun 10", "Jun 25", "Invited"]] },
    ],
  },
  creator: {
    brand: "Willow Practice", product: "Content operations", title: "Weekly distribution briefing", subtitle: "From recorded conversation to reviewed, scheduled content.",
    kpis: [["Assets ready", "12", "In this sample week"], ["Awaiting review", "3", "Editorial queue"], ["Sample plays", "840", "Across published episodes"], ["Email opens", "186", "Latest sample send"]],
    tables: [
      { label: "Distribution", icon: Activity, columns: ["Content", "Channel", "Owner", "Scheduled", "Status"], rows: [["A quieter morning", "Podcast", "Robin Hart", "Mon 09:00", "Published"], ["Small habits, steady days", "Blog", "Casey Elm", "Tue 10:00", "Published"], ["Your weekly pause", "Email", "Robin Hart", "Wed 08:30", "Scheduled"], ["A moment to reset", "Short video", "Casey Elm", "Thu 12:00", "Review"]] },
      { label: "Review queue", icon: FileCheck2, columns: ["Asset", "Format", "Reviewer", "Due", "Status"], rows: [["A moment to reset", "Short video", "Robin Hart", "Jun 12", "Review"], ["A steady routine", "Article", "Casey Elm", "Jun 13", "Review"], ["Weekend reading", "Email", "Robin Hart", "Jun 14", "Review"]] },
      { label: "Recordings", icon: Video, columns: ["Recording", "Duration", "Editor", "Recorded", "Status"], rows: [["A quieter morning", "18 min", "Casey Elm", "Jun 05", "Complete"], ["Small habits", "12 min", "Robin Hart", "Jun 10", "Editing"], ["A weekly pause", "4 min", "Casey Elm", "Jun 11", "Editing"]] },
    ],
  },
  supplement: {
    brand: "Juniper Goods", product: "Email & commerce", title: "Email performance", subtitle: "Campaigns, lifecycle flows and store events in one report.",
    kpis: [["Sample recipients", "640", "Latest campaign"], ["Open rate", "38%", "Sample campaign data"], ["Click rate", "2.4%", "Sample campaign data"], ["Sample orders", "18", "Attributed in this demo"]],
    tables: [
      { label: "Campaigns", icon: Mail, columns: ["Campaign", "Audience", "Delivered", "Open rate", "Status"], rows: [["A little everyday care", "New readers", "240", "37%", "Sent"], ["Meet the ingredients", "Product interest", "180", "41%", "Sent"], ["Your routine, revisited", "Returning shoppers", "220", "36%", "Sent"], ["The weekend note", "Engaged readers", "160", "Not sent", "Draft"]] },
      { label: "Flows", icon: Layers, columns: ["Flow", "Trigger", "Entered", "Completed", "Status"], rows: [["Welcome series", "New subscription", "42", "28", "Live"], ["Cart reminder", "Checkout started", "16", "10", "Live"], ["After your order", "Order fulfilled", "18", "12", "Live"], ["Back in stock", "Availability event", "8", "0", "Draft"]] },
      { label: "Segments", icon: Users, columns: ["Segment", "Rule", "Profiles", "Updated", "Status"], rows: [["New readers", "Joined this month", "240", "Today", "Active"], ["Product interest", "Viewed a collection", "180", "Today", "Active"], ["Returning shoppers", "Previous purchase", "220", "Today", "Active"]] },
    ],
  },
  newsletter: {
    brand: "Field Notes Weekly", product: "Publication studio", title: "Issue overview", subtitle: "The next issue, its production checklist and reader activity.",
    kpis: [["Sample readers", "320", "Fictional audience"], ["Open rate", "42%", "Latest sample issue"], ["Unique clicks", "19", "Latest sample issue"], ["Next issue", "Jun 17", "Tuesday, 08:00"]],
    tables: [
      { label: "Issues", icon: BookOpen, columns: ["Issue", "Send date", "Delivered", "Open rate", "Status"], rows: [["Make room for good work", "Jun 17", "Not sent", "Not sent", "Draft"], ["A clearer start", "Jun 10", "318", "42%", "Sent"], ["The useful question", "Jun 03", "306", "40%", "Sent"], ["Less noise, more focus", "May 27", "292", "43%", "Sent"]] },
      { label: "Production", icon: ClipboardList, columns: ["Task", "Owner", "Due", "Issue", "Status"], rows: [["Collect source notes", "Blair Fern", "Jun 15", "Make room", "Complete"], ["Edit opening essay", "Remy Lake", "Jun 16", "Make room", "Review"], ["Check links and preview", "Blair Fern", "Jun 16", "Make room", "Pending"], ["Schedule the issue", "Remy Lake", "Jun 16", "Make room", "Pending"]] },
      { label: "Audience", icon: Users, columns: ["Segment", "Readers", "Source", "Updated", "Status"], rows: [["Weekly readers", "248", "Signup form", "Today", "Active"], ["New subscribers", "32", "Referral", "Today", "Active"], ["Occasional readers", "40", "Signup form", "Today", "Active"]] },
    ],
  },
};
