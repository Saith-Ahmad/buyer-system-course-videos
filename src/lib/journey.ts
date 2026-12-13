import type { Accent } from "./db/schema";

export const journey: { title: string; range: string; accent: Accent; stages: [number | null, string][] }[] = [
  { title: "Getting in touch", range: "Stages 1 to 3", accent: "blue", stages: [[1, "New Lead"], [2, "Contact Attempted"], [3, "Connected"]] },
  { title: "The meeting", range: "Stages 4 to 7", accent: "violet", stages: [[4, "Consultation Scheduled"], [5, "Missed Meeting"], [6, "Intake Form Completed"], [7, "Presentation Completed"]] },
  { title: "Becoming a client & approval", range: "Stages 8 to 11", accent: "green", stages: [[8, "New Client"], [9, "Step 1 of Approval"], [10, "Step 2 of Approval"], [11, "Step 3 of Approval"]] },
  { title: "Finding the home", range: "Stages 12 to 15", accent: "amber", stages: [[12, "Searching / Matching Property"], [13, "Properties Identified"], [14, "Offer Process"], [15, "Deal Structuring"]] },
  { title: "From contract to keys", range: "Stages 16 to 20", accent: "teal", stages: [[16, "Under Contract"], [17, "RMLO Engaged"], [18, "Servicing Company Engaged"], [19, "Closing Scheduled"], [20, "Closed - Keys / Moved In"]] },
  { title: "Side exits", range: "Any stage", accent: "slate", stages: [[null, "Lost"], [21, "Disqualified"]] },
];
