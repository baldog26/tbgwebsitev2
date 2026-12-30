import { industries } from "./industries";

/**
 * Tool marks for the "tools you already use" grid, ported from lib/home-tool-logos.ts on the Lovable site.
 * Files live in /images/tools. `wordmark` logos get a wider box; `lightSurface` logos are dark marks
 * that need a light chip to read on the dark band. Order matters: the first rows are what people see first.
 */
export type ToolLogo = { name: string; file?: string; href?: string; wordmark?: boolean; lightSurface?: boolean; aliases?: string[] };

export const toolLogos: readonly ToolLogo[] = [
  { name: "ClickUp", file: "clickup.svg", href: "/integrations/clickup" },
  { name: "Klaviyo", file: "klaviyo.svg", wordmark: true, lightSurface: true, href: "/integrations/klaviyo" },
  { name: "Google", file: "google.png", wordmark: true, href: "https://workspace.google.com", aliases: ["Google Workspace", "Google Drive"] },
  { name: "Google Drive", file: "google.png", wordmark: true, href: "https://drive.google.com" },
  { name: "Google Docs", file: "google.png", wordmark: true, href: "https://docs.google.com" },
  { name: "Google Ads", href: "https://ads.google.com", aliases: ["Google Ads Report editor"] },
  { name: "Slack", file: "slack.svg" },
  { name: "n8n", file: "n8n.svg", href: "/integrations/n8n" },
  { name: "Zapier", file: "zapier.svg", href: "/integrations/zapier" },
  { name: "Beehiiv", file: "beehiiv.svg", wordmark: true, href: "https://www.beehiiv.com" },
  { name: "Shopify", file: "shopify.svg" },
  { name: "Microsoft", file: "microsoft.png", wordmark: true, href: "https://www.microsoft.com/microsoft-365", aliases: ["Microsoft 365"] },
  { name: "Notion", file: "notion.svg" },
  { name: "Make", file: "make.svg" },
  { name: "Stripe", file: "stripe.svg" },
  { name: "Gmail", file: "gmail.svg" },
  { name: "Google Sheets", file: "googlesheets.svg" },
  { name: "Asana", file: "asana.svg" },
  { name: "monday.com", file: "monday.png" },
  { name: "Airtable", file: "airtable.svg" },
  { name: "Calendly", file: "calendly.svg" },
  { name: "Zoom", file: "zoom.svg" },
  { name: "Circle", file: "circle.svg", wordmark: true },
  { name: "Kajabi", file: "kajabi.png", wordmark: true, lightSurface: true },
  { name: "Mailchimp", file: "mailchimp.svg" },
  { name: "HubSpot", file: "hubspot.svg", href: "/integrations/hubspot" },
  { name: "Salesforce", file: "salesforce.svg" },
  { name: "Pipedrive", file: "pipedrive.svg", wordmark: true, lightSurface: true },
  { name: "HighLevel", file: "highlevel.png", wordmark: true, lightSurface: true },
  { name: "QuickBooks", file: "quickbooks.svg" },
  { name: "Claude", file: "claude.svg", href: "https://claude.ai" },
  { name: "OpenAI", file: "openai.svg", href: "https://chatgpt.com", aliases: ["ChatGPT"] },
  { name: "ChatGPT", file: "openai.svg", href: "https://chatgpt.com" },
  { name: "Canva", file: "canva.svg" },
  { name: "Riverside", file: "riverside.svg", wordmark: true, lightSurface: true },
  { name: "YouTube", file: "youtube.svg" },
  { name: "Meta", file: "meta.svg", href: "https://www.facebook.com/business/ads", aliases: ["Meta Ads"] },
  { name: "SMS", href: undefined },
  { name: "LinkedIn", file: "linkedin.svg" },
  { name: "ManyChat", file: "manychat.svg", wordmark: true },
  { name: "Buzzsprout", file: "buzzsprout.svg", wordmark: true, lightSurface: true },
  { name: "Teachable", file: "teachable.png", wordmark: true },
  { name: "Webflow", file: "webflow.svg" },
  { name: "Trello", file: "trello.svg" },
  { name: "Apollo.io", file: "apollo-io.svg" },
  { name: "Clay", file: "clay.png", wordmark: true, lightSurface: true },
  { name: "DocuSign", file: "docusign.png", wordmark: true, lightSurface: true },
  { name: "PandaDoc", file: "pandadoc.png", wordmark: true, lightSurface: true },
  { name: "Gusto", file: "gusto.png", wordmark: true },
  { name: "ADP", file: "adp.png" },
  { name: "Paychex", file: "paychex.png", wordmark: true },
  { name: "Rippling", file: "rippling.png", wordmark: true, lightSurface: true },
  { name: "BambooHR", file: "bamboohr.png", wordmark: true },
  { name: "Xero", file: "xero.png", wordmark: true },
  { name: "Oracle NetSuite", file: "netsuite.png", wordmark: true, lightSurface: true },
  { name: "ServiceTitan", file: "servicetitan.png", wordmark: true, lightSurface: true },
  { name: "Jobber", file: "jobber.png", wordmark: true },
  { name: "Housecall Pro", file: "housecallpro.png", wordmark: true, lightSurface: true },
  { name: "Procore", file: "procore.png", wordmark: true, lightSurface: true },
  { name: "Buildertrend", file: "buildertrend.png" },
  { name: "Mindbody", file: "mindbody.png", wordmark: true, lightSurface: true },
  { name: "Jane App", file: "janeapp.png" },
  { name: "SimplePractice", file: "simplepractice.png", wordmark: true },
  { name: "Zendesk", file: "zendesk.png", lightSurface: true },
  { name: "Intercom", file: "intercom.png", wordmark: true, lightSurface: true },
];

export const toolIndustryFilters = [{ id: "all", name: "All" }, ...industries.map(({ id, name }) => ({ id, name }))];

/** Tools that fit every industry stay lit whatever filter is on. */
export const alwaysRelevantTools: readonly string[] = [
  "Google", "Gmail", "Google Sheets", "Microsoft", "Slack", "Zoom", "Notion", "ClickUp", "Asana", "monday.com", "Airtable",
  "Zapier", "Make", "n8n", "OpenAI", "Claude", "Calendly", "Stripe", "DocuSign", "PandaDoc",
];

export const industryToolGroups: Readonly<Record<string, readonly string[]>> = {
  health: ["Mindbody", "Jane App", "SimplePractice", "Shopify", "Klaviyo", "Beehiiv", "Mailchimp", "Kajabi", "Teachable", "Circle", "HighLevel", "QuickBooks", "Canva", "YouTube", "Riverside", "Buzzsprout", "ManyChat", "Meta"],
  "home-services": ["ServiceTitan", "Jobber", "Housecall Pro", "QuickBooks", "Gusto", "ADP", "HighLevel", "Mailchimp"],
  construction: ["Procore", "Buildertrend", "ADP", "QuickBooks", "Gusto", "Rippling", "BambooHR", "Paychex"],
  professional: ["QuickBooks", "Xero", "Oracle NetSuite", "HubSpot", "Salesforce", "Pipedrive", "ADP", "Gusto", "Rippling", "BambooHR", "Paychex", "Mailchimp"],
  agencies: ["HubSpot", "Salesforce", "Pipedrive", "Clay", "Apollo.io", "Meta", "LinkedIn", "Klaviyo", "Beehiiv", "Mailchimp", "Shopify", "Canva", "Webflow", "Trello", "Riverside"],
  education: ["Kajabi", "Teachable", "Circle", "Klaviyo", "Beehiiv", "Mailchimp", "HighLevel", "YouTube", "Canva", "Riverside", "Buzzsprout", "ManyChat"],
  commerce: ["Shopify", "Klaviyo", "Beehiiv", "Mailchimp", "Zendesk", "Intercom", "Meta", "QuickBooks", "Oracle NetSuite", "ManyChat"],
  property: ["HighLevel", "HubSpot", "Pipedrive", "Meta", "Mailchimp"],
  recruiting: ["HubSpot", "Salesforce", "Clay", "Apollo.io", "LinkedIn", "Rippling", "Gusto", "BambooHR", "ADP", "Paychex"],
  finance: ["Salesforce", "HubSpot", "QuickBooks", "Xero", "Oracle NetSuite"],
  logistics: ["QuickBooks", "ADP", "ServiceTitan", "Gusto"],
};

export function isToolHighlighted(name: string, industryId: string): boolean {
  return industryId === "all" || alwaysRelevantTools.includes(name) || (industryToolGroups[industryId]?.includes(name) ?? false);
}

/** Resolve a workflow tool name, including aliases, to a catalog entry. */
export function findTool(name: string): ToolLogo | undefined {
  const needle = name.trim().toLowerCase();
  return toolLogos.find((tool) => tool.name.toLowerCase() === needle || tool.aliases?.some((alias) => alias.toLowerCase() === needle));
}
