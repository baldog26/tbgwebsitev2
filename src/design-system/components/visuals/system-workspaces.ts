import type { SystemEvent, SystemKind } from "./system-examples";

/** Workflow graphs for the "How it runs" canvas, ported from system-workspaces.ts. All names and records are fictional. */
export type WorkspaceNode = {
  id: string; label: string; tool: string; tag: SystemEvent["tag"]; x: number; y: number;
  icon: "trigger" | "table" | "ai" | "branch" | "mail" | "person" | "calendar" | "file"; detail: string; output: string;
};
export type WorkspaceGraph = { title: string; nodes: WorkspaceNode[]; edges: Array<[string, string]> };

export const workspaceGraphs: Record<SystemKind, WorkspaceGraph> = {
  leads: { title: "Website inquiry to booked call", nodes: [
    { id: "inquiry", label: "Inquiry received", tool: "Webhook", tag: "Automated", x: 25, y: 150, icon: "trigger", detail: "Receive a new website form submission.", output: "Mira Bell / Elm Studio / Commercial inquiry" },
    { id: "crm", label: "Create contact", tool: "CRM", tag: "Automated", x: 175, y: 150, icon: "table", detail: "Match the contact and add the inquiry to the pipeline.", output: "Contact created / Source: website" },
    { id: "reply", label: "Draft first reply", tool: "AI agent", tag: "AI", x: 325, y: 150, icon: "ai", detail: "Write a short reply using the inquiry and approved tone.", output: "Hi Mira, thanks for the details. Let's talk through your scope." },
    { id: "send", label: "Send reply", tool: "Email", tag: "Automated", x: 475, y: 150, icon: "mail", detail: "Send the approved reply with the meeting link.", output: "Reply delivered / 9:15 AM" },
    { id: "owner", label: "Sales handoff", tool: "Team inbox", tag: "Person", x: 625, y: 45, icon: "person", detail: "Put high-interest inquiries in the sales lead's queue.", output: "Assigned to Rowan Blake / Ready to call" },
    { id: "booking", label: "Call booked", tool: "Calendar", tag: "Automated", x: 625, y: 260, icon: "calendar", detail: "Listen for a booking and update the pipeline.", output: "Wednesday / 2:00 PM / Confirmed" },
  ], edges: [["inquiry", "crm"], ["crm", "reply"], ["reply", "send"], ["send", "owner"], ["send", "booking"]] },
  onboarding: { title: "Signed contract to ready project", nodes: [
    { id: "signed", label: "Contract signed", tool: "Webhook", tag: "Automated", x: 25, y: 145, icon: "trigger", detail: "Start when the contract is signed.", output: "Elm Studio / Signed Tuesday" },
    { id: "intake", label: "Read intake", tool: "Form", tag: "Automated", x: 175, y: 145, icon: "file", detail: "Collect the project goals and required files.", output: "Goals received / Brand files missing" },
    { id: "check", label: "Files complete?", tool: "Condition", tag: "Automated", x: 325, y: 145, icon: "branch", detail: "Check whether all required files are attached.", output: "Missing files / Send to account lead" },
    { id: "project", label: "Build project", tool: "Project template", tag: "AI", x: 475, y: 35, icon: "ai", detail: "Create the project from the approved delivery template.", output: "12 tasks / Owners assigned" },
    { id: "welcome", label: "Welcome client", tool: "Email", tag: "Automated", x: 625, y: 35, icon: "mail", detail: "Send the welcome message and kickoff details.", output: "Kickoff / Thursday at 10:00 AM" },
    { id: "request", label: "Request files", tool: "Account lead", tag: "Person", x: 475, y: 260, icon: "person", detail: "Only missing information needs a personal follow-up.", output: "Rowan Blake / Waiting for brand files" },
    { id: "resume", label: "Files received", tool: "Form event", tag: "Automated", x: 625, y: 260, icon: "file", detail: "Continue the project when the missing files arrive.", output: "All required files attached / Continue" },
  ], edges: [["signed", "intake"], ["intake", "check"], ["check", "project"], ["project", "welcome"], ["check", "request"], ["request", "resume"]] },
  content: { title: "Recording to approved publishing queue", nodes: [
    { id: "upload", label: "Recording added", tool: "File trigger", tag: "Automated", x: 25, y: 150, icon: "trigger", detail: "Watch the team's recording folder.", output: "Project handoffs / Episode 01 / 24 minutes" },
    { id: "transcript", label: "Transcribe", tool: "AI agent", tag: "AI", x: 175, y: 150, icon: "ai", detail: "Extract the transcript and useful moments.", output: "Transcript ready / Key moments marked" },
    { id: "blog", label: "Draft article", tool: "Writing agent", tag: "AI", x: 325, y: 20, icon: "file", detail: "Turn the recording into a useful article.", output: "A better project handoff / Draft ready" },
    { id: "newsletter", label: "Draft newsletter", tool: "Writing agent", tag: "AI", x: 325, y: 150, icon: "mail", detail: "Write a short email from the same recording.", output: "This week's handoff checklist / Draft ready" },
    { id: "clips", label: "Prepare clips", tool: "Video pipeline", tag: "Automated", x: 325, y: 280, icon: "file", detail: "Prepare short clips with captions.", output: "3 clips / Captions attached" },
    { id: "review", label: "Review drafts", tool: "Approval queue", tag: "Person", x: 505, y: 150, icon: "person", detail: "The content lead reviews all drafts before publishing.", output: "Jules Reed / 6 pieces ready for review" },
    { id: "publish", label: "Schedule", tool: "Calendar", tag: "Automated", x: 655, y: 150, icon: "calendar", detail: "Add approved pieces to the publishing calendar.", output: "Tuesday article / Thursday newsletter" },
  ], edges: [["upload", "transcript"], ["transcript", "blog"], ["transcript", "newsletter"], ["transcript", "clips"], ["blog", "review"], ["newsletter", "review"], ["clips", "review"], ["review", "publish"]] },
  briefing: { title: "Source data to Monday report", nodes: [
    { id: "crm", label: "Read pipeline", tool: "CRM", tag: "Automated", x: 35, y: 30, icon: "table", detail: "Read this week's inquiry and booking totals.", output: "14 inquiries / 6 calls" },
    { id: "projects", label: "Read projects", tool: "Project tool", tag: "Automated", x: 35, y: 170, icon: "table", detail: "Read the current delivery statuses.", output: "11 on track / 2 need attention" },
    { id: "invoices", label: "Read invoices", tool: "Finance tool", tag: "Automated", x: 35, y: 310, icon: "file", detail: "Find invoices that need follow-up.", output: "Sample invoice 04 / 15 days overdue" },
    { id: "merge", label: "Join records", tool: "Merge", tag: "Automated", x: 245, y: 170, icon: "branch", detail: "Combine source records into one weekly view.", output: "3 sources / Records matched" },
    { id: "summary", label: "Write summary", tool: "AI agent", tag: "AI", x: 415, y: 170, icon: "ai", detail: "Summarize changes and flag the next actions.", output: "Two items need an owner this week." },
    { id: "report", label: "Deliver report", tool: "Team workspace", tag: "Automated", x: 625, y: 65, icon: "mail", detail: "Share the report before the weekly check-in.", output: "Monday / 7:00 AM / Delivered" },
    { id: "action", label: "Review actions", tool: "Team lead", tag: "Person", x: 625, y: 280, icon: "person", detail: "Assign owners to the flagged items.", output: "Rowan Blake / Kickoff follow-up" },
  ], edges: [["crm", "merge"], ["projects", "merge"], ["invoices", "merge"], ["merge", "summary"], ["summary", "report"], ["summary", "action"]] },
  people: { title: "Time off request to updated calendar", nodes: [
    { id: "form", label: "Request time off", tool: "People portal", tag: "Person", x: 25, y: 155, icon: "person", detail: "A team member submits their dates in the portal.", output: "Mira Bell / Dec 3 to Dec 4 / 2 days" },
    { id: "balance", label: "Check balance", tool: "People records", tag: "Automated", x: 190, y: 155, icon: "table", detail: "Check the remaining balance and team coverage.", output: "8 days available / Coverage clear" },
    { id: "approve", label: "Lead approval", tool: "Approval queue", tag: "Person", x: 355, y: 155, icon: "person", detail: "The team lead approves or returns the request.", output: "Rowan Blake / Approved" },
    { id: "calendar", label: "Update calendar", tool: "Calendar", tag: "Automated", x: 540, y: 45, icon: "calendar", detail: "Add approved dates to the shared team calendar.", output: "Time off added / Team notified" },
    { id: "record", label: "Update balance", tool: "People records", tag: "Automated", x: 540, y: 275, icon: "table", detail: "Deduct the approved days and store the decision.", output: "6 days remaining / Decision saved" },
  ], edges: [["form", "balance"], ["balance", "approve"], ["approve", "calendar"], ["approve", "record"]] },
};
