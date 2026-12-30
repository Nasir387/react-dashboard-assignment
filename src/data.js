
export const initialDashboard = [
  {
    id: "cspm",
    name: "CSPM Executive Dashboard",
    subtitle: "Cloud security posture management",
    color: "#6366f1",
    widgets: [
      {
        id: "cloud-accounts",
        name: "Cloud Accounts",
        text: "Connected accounts overview",
        type: "donut",
        value: 2,
        total: 5,
        color: "#6366f1",
      },
      {
        id: "risk-assessment",
        name: "Cloud Account Risk Assessment",
        text: "Total risks identified: 9659",
        type: "donut",
        value: 9659,
        total: 12000,
        color: "#10b981",
      },
    ],
  },
  {
    id: "cwpp",
    name: "CWPP Dashboard",
    subtitle: "Workload protection and monitoring",
    color: "#0ea5e9",
    widgets: [
      {
        id: "namespace-alerts",
        name: "Top 5 Namespace Specific Alerts",
        text: "No graph data available",
        type: "empty",
      },
      {
        id: "workload-alerts",
        name: "Workload Alerts",
        text: "No graph data available",
        type: "empty",
      },
    ],
  },
  {
    id: "registry",
    name: "Registry Scan",
    subtitle: "Container image security",
    color: "#f59e0b",
    widgets: [
      {
        id: "image-risk",
        name: "Image Risk Assessment",
        text: "1470 Total vulnerabilities",
        type: "bar",
        values: [40, 75, 30],
        labels: ["Critical", "High", "Medium"],
      },
      {
        id: "image-security",
        name: "Image Security Issues",
        text: "2 Total images",
        type: "bar",
        values: [45, 65, 35],
        labels: ["Critical", "High", "Medium"],
      },
    ],
  },
];

export const widgetCatalog = [
  ...initialDashboard.flatMap((category) =>
    category.widgets.map((widget) => ({
      ...widget,
      category: category.id,
    }))
  ),
  {
    id: "ticket-summary",
    name: "Ticket Summary",
    text: "Open tickets: 12 | Resolved: 38",
    category: "cwpp",
    type: "empty",
  },
];
