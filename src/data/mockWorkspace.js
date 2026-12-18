export const CLIENTS = [
  {
    id: "sunrise",
    name: "Sunrise Foods",
    owner: "MK",
    callIn: "10 min",
    lastSaid: {
      quote: "Can we lock the festive packaging copy by 4 PM today, and confirm the revised retainer invoice?",
      from: "Ananya (VP Brand)",
      channel: "Slack",
      when: "Today, 09:15 AM",
    },
    projects: [
      { id: "p1", title: "Festive Packaging Refresh", waitingOn: "us", status: "In review edit", due: "Today" },
      { id: "p2", title: "Reels Batch x6", waitingOn: "client", status: "Awaiting sign-off", due: "Tomorrow" },
    ],
    invoices: [
      { id: "inv-104", label: "Nov Retainer — ₹2,40,000", waitingOn: "client", status: "Overdue 4d" },
    ],
    deals: [
      { id: "d-12", label: "Q1 Campaign Retainer", waitingOn: "us", status: "Proposal draft" },
    ],
    hiring: [
      { id: "h-1", label: "Video Editor (Contract)", waitingOn: "client", status: "Final deck shared" },
    ],
  },
  {
    id: "kestrel",
    name: "Kestrel Motors",
    owner: "NV",
    callIn: "45 min",
    lastSaid: {
      quote: "Legal approved the EV launch script; send the final export link whenever ready.",
      from: "Rohan (Marketing Lead)",
      channel: "Email",
      when: "Yesterday",
    },
    projects: [
      { id: "p3", title: "EV 30s Launch Film", waitingOn: "us", status: "Color grading", due: "In 2d" },
    ],
    invoices: [
      { id: "inv-109", label: "Shoot Milestone — ₹4,10,000", waitingOn: "client", status: "Due in 3d" },
    ],
    deals: [
      { id: "d-19", label: "Dealer Kit Expansion", waitingOn: "client", status: "Budget check" },
    ],
    hiring: [],
  },
];

export const ATTENTION_ITEMS = [
  { id: "a1", app: "Finance", clientId: "sunrise", client: "Sunrise Foods", title: "Invoice #104 overdue (₹2.4L)", waitingOn: "client", meta: "4d overdue" },
  { id: "a2", app: "Projects", clientId: "sunrise", client: "Sunrise Foods", title: "Festive Packaging Refresh — v3 copy", waitingOn: "us", meta: "Due today" },
  { id: "a3", app: "Sales", clientId: "sunrise", client: "Sunrise Foods", title: "Q1 Retainer proposal deck", waitingOn: "us", meta: "Call in 10m" },
  { id: "a4", app: "Hiring", clientId: "sunrise", client: "Sunrise Foods", title: "Contract Editor portfolio review", waitingOn: "client", meta: "2d waiting" },
  { id: "a5", app: "Projects", clientId: "kestrel", client: "Kestrel Motors", title: "EV 30s Film — final export", waitingOn: "us", meta: "Due in 2d" },
];

export const APPS = [
  { id: "projects", label: "Projects", roles: ["admin", "editor"] },
  { id: "clients", label: "Clients", roles: ["admin", "editor"] },
  { id: "finance", label: "Finance", roles: ["admin"] },
  { id: "hiring", label: "Hiring", roles: ["admin"] },
  { id: "sales", label: "Sales", roles: ["admin"] },
];
