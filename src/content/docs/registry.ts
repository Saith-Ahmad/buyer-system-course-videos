import type { ComponentType } from "react";
import type { Accent } from "@/lib/db/schema";
import BuyerApproval from "./buyer/approval";
import BuyerContractToKeys from "./buyer/contract-to-keys";
import BuyerExitsAndAnytime from "./buyer/exits-and-anytime";
import BuyerFindingTheHome from "./buyer/finding-the-home";
import BuyerForms from "./buyer/forms";
import BuyerGettingInTouch from "./buyer/getting-in-touch";
import BuyerIndex from "./buyer/index";
import BuyerMoney from "./buyer/money";
import BuyerRules from "./buyer/rules";
import BuyerTheMeeting from "./buyer/the-meeting";

export type DocPage = {
  /** "" is the track's start page (/docs/<track>). */
  slug: string;
  title: string;
  navLabel: string;
  description: string;
  Component: ComponentType;
};

export type DocTrack = {
  slug: string;
  title: string;
  description: string;
  accent: Accent;
  status: "live" | "coming-soon";
  pages: DocPage[];
};

export const tracks: DocTrack[] = [
  {
    slug: "buyer",
    title: "Homebuyer System",
    description: "Every stage of the homebuyer process, from first hello to the keys.",
    accent: "blue",
    status: "live",
    pages: [
      { slug: "", title: "Your Homebuyer System, from first hello to the keys", navLabel: "Start here", description: "Every stage of the homebuyer process: what it is, why it's there, and how you, the buyer and the system each play their part.", Component: BuyerIndex },
      { slug: "getting-in-touch", title: "Getting in touch", navLabel: "1 · Getting in touch", description: "From the first contact to a qualified buyer with a booked meeting.", Component: BuyerGettingInTouch },
      { slug: "the-meeting", title: "The meeting", navLabel: "2 · The meeting", description: "The in-person consultation: the meeting, the Intake form, the presentation and the decision.", Component: BuyerTheMeeting },
      { slug: "approval", title: "Becoming a client & approval", navLabel: "3 · Approval", description: "The buyer signs on, then goes through the 3 approval steps.", Component: BuyerApproval },
      { slug: "finding-the-home", title: "Finding the home", navLabel: "4 · Finding the home", description: "The buyer chooses 3 homes, you make an offer, and the deal is put together.", Component: BuyerFindingTheHome },
      { slug: "contract-to-keys", title: "From contract to keys", navLabel: "5 · Contract to keys", description: "Earnest money, the transaction team, closing day and the keys.", Component: BuyerContractToKeys },
      { slug: "exits-and-anytime", title: "Exits & anytime", navLabel: "6 · Exits & anytime", description: "What happens when a buyer steps off the road, goes back a step, or replies to a message.", Component: BuyerExitsAndAnytime },
      { slug: "forms", title: "The 5 forms", navLabel: "The 5 forms", description: "What each form looks like, who fills it, when, and what it tells you.", Component: BuyerForms },
      { slug: "money", title: "Money", navLabel: "Money", description: "Two payments go to you, two go to the title company. No money moves through the system.", Component: BuyerMoney },
      { slug: "rules", title: "Rules & outside the system", navLabel: "Rules & outside the system", description: "The rules that keep everything working, and what the system does not do for you.", Component: BuyerRules },
    ],
  },
  {
    slug: "seller",
    title: "Seller System",
    description: "How a seller moves from first contact to a closed sale.",
    accent: "teal",
    status: "coming-soon",
    pages: [],
  },
  {
    slug: "referral",
    title: "Referral Partner System",
    description: "How referral partners send you buyers and sellers, and how you keep them in the loop.",
    accent: "violet",
    status: "coming-soon",
    pages: [],
  },
];

export function getTrack(slug: string) {
  return tracks.find((t) => t.slug === slug && t.status === "live");
}

export function docHref(track: string, page: string) {
  return page ? `/docs/${track}/${page}` : `/docs/${track}`;
}

/** Lesson module slug -> matching written guide, shown as "Read the guide" on module pages. */
export const moduleDocs: Record<string, string> = {
  "start-here": "/docs/buyer",
  "getting-in-touch": "/docs/buyer/getting-in-touch",
  "the-meeting": "/docs/buyer/the-meeting",
  "becoming-a-client-and-approval": "/docs/buyer/approval",
  "finding-the-home": "/docs/buyer/finding-the-home",
  "from-contract-to-keys": "/docs/buyer/contract-to-keys",
  "exits-and-anytime": "/docs/buyer/exits-and-anytime",
  "the-5-forms": "/docs/buyer/forms",
  money: "/docs/buyer/money",
  "rules-and-outside-the-system": "/docs/buyer/rules",
};
