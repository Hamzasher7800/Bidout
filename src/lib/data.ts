// Centralised mock data powering the BidOut prototype screens.

export const currentUser = {
  name: "Aubrey McClendon",
  firstName: "Aubrey",
  lastName: "McClendon",
  email: "aubrey@bidout.app",
  role: "Administrator",
  company: "Chesapeake Energy",
  avatar:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
};

export type Bid = {
  id: string;
  title: string;
  creator: string;
  entries: number;
  endTime: string;
  status: "open" | "draft" | "closed" | "receiving";
};

export const activeBids: Bid[] = Array.from({ length: 4 }).map((_, i) => ({
  id: "10007",
  title: "Water job",
  creator: "Rodney Giles",
  entries: 0,
  endTime: "-",
  status: "open" as const,
}));

export const activeShipments: Bid[] = Array.from({ length: 4 }).map(() => ({
  id: "10007",
  title: "Water job",
  creator: "Rodney Giles",
  entries: 0,
  endTime: "-",
  status: "open" as const,
}));

export const allBids: Bid[] = [
  { id: "1064", title: "This is a test template", creator: "Rodney Giles", entries: 0, endTime: "08/26/2022, 10:00 am", status: "open" },
  { id: "1063", title: "Sheu", creator: "Baker Hughes", entries: 0, endTime: "08/26/2022, 10:00 am", status: "open" },
  { id: "1062", title: "tes", creator: "Rodney Giles", entries: 0, endTime: "08/26/2022, 10:00 am", status: "open" },
  { id: "1061", title: "af", creator: "Rodney Giles", entries: 0, endTime: "08/26/2022, 10:00 am", status: "open" },
  { id: "1059", title: "ted", creator: "Rodney Giles", entries: 0, endTime: "08/26/2022, 10:00 am", status: "open" },
  { id: "1058", title: "test", creator: "Rodney Giles", entries: 0, endTime: "08/26/2022, 10:00 am", status: "open" },
];

export const draftBids: Bid[] = [
  { id: "1061", title: "Water Job", creator: "Rodney Giles", entries: 0, endTime: "08/26/2022, 10:00 am", status: "draft" },
  { id: "1059", title: "Water Job", creator: "Rodney Giles", entries: 0, endTime: "08/26/2022, 10:00 am", status: "draft" },
  { id: "1058", title: "Water Job", creator: "Rodney Giles", entries: 0, endTime: "08/26/2022, 10:00 am", status: "draft" },
];

export const closedBids: Bid[] = [
  { id: "1042", title: "Compressor Separator Bid", creator: "Tyler Cherry", entries: 4, endTime: "06/10/2022, 09:00 am", status: "closed" },
  { id: "1039", title: "Frac Sand Supply", creator: "Rodney Giles", entries: 7, endTime: "05/28/2022, 03:00 pm", status: "closed" },
  { id: "1030", title: "Pipeline Coating", creator: "Baker Hughes", entries: 2, endTime: "05/12/2022, 11:00 am", status: "closed" },
];

export type Activity = {
  id: number;
  kind: "message" | "bid";
  actor: string;
  text: string;
  time: string;
  unread?: boolean;
};

export const activities: Activity[] = [
  { id: 1, kind: "message", actor: "Laura", text: "sent you new messages.", time: "12m", unread: true },
  { id: 2, kind: "message", actor: "Aubrey", text: "sent you a new message.", time: "32m" },
  { id: 3, kind: "message", actor: "Laura", text: "sent you new messages.", time: "1h" },
  { id: 4, kind: "bid", actor: "Your bid", text: "Water Job was created.", time: "1d" },
  { id: 5, kind: "bid", actor: "Your bid", text: "Water Job was created.", time: "2d" },
  { id: 6, kind: "message", actor: "John", text: "sent you a new message.", time: "3d" },
  { id: 7, kind: "message", actor: "Peter", text: "sent you a new message.", time: "4d" },
  { id: 8, kind: "bid", actor: "Your bid", text: "Water Job was created.", time: "4d" },
  { id: 9, kind: "bid", actor: "Your bid", text: "Water Job was created.", time: "5d" },
  { id: 10, kind: "bid", actor: "Your bid", text: "Water Job was created.", time: "1w" },
  { id: 11, kind: "bid", actor: "Your bid", text: "Water Job was created.", time: "1w" },
  { id: 12, kind: "message", actor: "Peter", text: "sent you a new message.", time: "2w" },
];

export type ManagedUser = {
  id: number;
  name: string;
  email: string;
  lastLogin: string;
  permission: "User" | "Administrator";
  disabled?: boolean;
};

export const managedUsers: ManagedUser[] = [
  { id: 1, name: "Jerry Jones", email: "jjones@bidout.app", lastLogin: "04/04/2022 at 12:51 pm", permission: "User" },
  { id: 2, name: "Rodney Giles", email: "rgiles@bidout.app", lastLogin: "04/04/2022 at 12:51 pm", permission: "Administrator" },
  { id: 3, name: "Julia Parker", email: "kparker@bidout.app", lastLogin: "04/04/2022 at 12:51 pm", permission: "Administrator" },
  { id: 4, name: "Marcus Reed", email: "mreed@bidout.app", lastLogin: "03/29/2022 at 09:12 am", permission: "User", disabled: true },
];

export type AppModule = {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
};

export const modules: AppModule[] = [
  { id: "bids", name: "Bids & RFx", description: "Create and manage bids, RFPs and RFQs.", enabled: true },
  { id: "shipments", name: "Shipments", description: "Track and manage inbound & outbound shipments.", enabled: true },
  { id: "suppliers", name: "OFS Suppliers", description: "Directory of oilfield service suppliers.", enabled: true },
  { id: "messages", name: "Messages", description: "In-app messaging and group chats.", enabled: true },
  { id: "invoices", name: "Invoices", description: "Manage invoices and payments.", enabled: false },
  { id: "reporting", name: "Reporting", description: "Analytics and downloadable reports.", enabled: true },
  { id: "public", name: "Public RFx's", description: "Browse and respond to public opportunities.", enabled: false },
];

export type Supplier = {
  id: number;
  name: string;
  category: string;
  invited: boolean;
};

export const suppliers: Supplier[] = [
  { id: 1, name: "KLX Energy Services", category: "Chemicals", invited: true },
  { id: 2, name: "Tetra Technologies", category: "Water Management", invited: true },
  { id: 3, name: "Patterson-UTI", category: "Drilling", invited: false },
  { id: 4, name: "SelectWater Energy", category: "Water Management", invited: false },
];

export type TeamMember = { id: number; name: string; email: string };
export const teamMembers: TeamMember[] = [
  { id: 1, name: "Tyler Cherry", email: "tcherry@bidout.app" },
  { id: 2, name: "Rodney Giles", email: "rgiles@bidout.app" },
  { id: 3, name: "Abdul Hassan", email: "ahassan@bidout.app" },
];

export type LineItem = {
  id: number;
  description: string;
  unit: string;
  inputType: string;
  qty: number;
  comment: string;
};
export const lineItems: LineItem[] = Array.from({ length: 6 }).map((_, i) => ({
  id: i + 1,
  description: "Diesel",
  unit: "Gallon",
  inputType: "USD",
  qty: 1000,
  comment: "Buyer Comment",
}));

export type Attachment = {
  id: number;
  name: string;
  comment: string;
  size: string;
  uploadedBy: string;
  date: string;
};
export const attachments: Attachment[] = [
  { id: 1, name: "SafetyPlan.pdf", comment: "Safety Plan", size: "16kb", uploadedBy: "Tyler Cherry", date: "08/08/2022 1:29 pm" },
  { id: 2, name: "SiteSurvey.docx", comment: "Insurance Records", size: "7mb", uploadedBy: "Rodney Giles", date: "08/08/2022 1:29 pm" },
];

// Chat / Messages
export type Conversation = {
  id: number;
  name: string;
  subtitle?: string;
  bid?: string;
  time: string;
  group?: boolean;
  avatar?: string;
  unread?: number;
};

export const conversations: Conversation[] = [
  { id: 1, name: "Huges Tool Company", subtitle: "Compressor Separator Bid", bid: "Bid #120320", time: "10m ago", group: true },
  { id: 2, name: "Company Group", subtitle: "Compressor Separator Bid", bid: "Bid #120322", time: "10m ago", group: true },
  { id: 3, name: "Aubrey McClendon", time: "10m ago" },
  { id: 4, name: "Aubrey McClendon", time: "10m ago", avatar: currentUser.avatar },
  { id: 5, name: "Aubrey McClendon", time: "10m ago", avatar: currentUser.avatar },
  { id: 6, name: "Aubrey McClendon", time: "10m ago", avatar: currentUser.avatar },
];

export type ChatMessage = {
  id: number;
  author: string;
  self?: boolean;
  time: string;
  text?: string;
  image?: boolean;
  dateDivider?: string;
};

export const chatMessages: ChatMessage[] = [
  { id: 1, author: "Aubrey McClendon", self: true, time: "4:20 pm", text: "Hello John!" },
  { id: 2, author: "", time: "", dateDivider: "Apr 23rd" },
  { id: 3, author: "John Rockefeller", time: "6:30 am", text: "Can you bid on next job?\nPlease call me when you can." },
  { id: 4, author: "Aubrey McClendon", self: true, time: "10:30 am", text: "Sure!" },
  { id: 5, author: "John Rockefeller", time: "7:30 am", image: true },
];

// Create-bid wizard step meta
export const bidWizardSteps = [
  { key: "detail", label: "Bid Detail", status: "done" },
  { key: "suppliers", label: "Supplier Invitation", status: "warning" },
  { key: "team", label: "Team Members", status: "warning" },
  { key: "line-items", label: "Line Items", status: "warning" },
  { key: "attachments", label: "Attachments", status: "done" },
  { key: "questions", label: "Questions", status: "warning" },
] as const;
