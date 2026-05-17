export const receiptCopy = {
  "TASK-001": {
    humanSummary:
      "Order #ORD-2048 arrived 3 days after the expected delivery date, which meets your 48-hour refund threshold. I've drafted a partial refund response — but I've left the final approval for you, because full refunds go above the auto-execute limit in your policy.",
    draftResponse:
      "Hi [Customer], thank you for writing in. We're sorry your order arrived later than expected — that's not the experience we want for you. We've processed a partial refund to your original payment method, which should appear within 3–5 business days. If you'd like to discuss a full refund, reply here and our team will pick this up within the hour.",
    agentNotes:
      "Delivery was 72 hours late. Policy threshold is 48 hours. Partial refund auto-authorized. Full refund flag raised for manager review."
  },
  "TASK-002": {
    humanSummary:
      "The Tampines outlet's Saturday hours have been updated from 11AM–6PM to 10AM–8PM. Request came from the verified merchant portal, which your SOP covers as auto-approvable. Change is live in the store record.",
    whyNotActed: null,
    draftResponse: null,
    agentNotes:
      "Source verified as merchant portal. No conflicting schedule found. Database updated. Rollback available if needed."
  },
  "TASK-003": {
    humanSummary:
      "SKU SNK-881's price has been corrected from $3.90 to $4.50. Internal QA flagged this alongside a supplier update reference, which meets the policy bar for a direct catalog update. The old price is recorded if you need to roll back.",
    agentNotes:
      "Supplier update referenced in task description. Price delta: $0.60. Change falls within catalog ops auto-execute threshold. Before/after state preserved."
  },
  "TASK-004": {
    humanSummary:
      "I couldn't approve this vendor. The onboarding form is missing two required fields: bank account details and UEN. Approving without these creates payment and compliance exposure — so I've flagged it for follow-up instead.",
    whyNotActed:
      "Bank account and UEN fields are absent. Policy requires both before onboarding can be completed. Approving would bypass financial compliance checks.",
    draftResponse:
      "Hi [Vendor], thank you for submitting your onboarding form — we're almost there. To complete your setup, we just need two more details: your bank account number and your UEN (Unique Entity Number). You can update these directly at [Vendor Portal Link]. Once received, we'll process your onboarding within one business day."
  },
  "TASK-005": {
    humanSummary:
      "This one needs a human. The customer is describing a double charge — that's a financial dispute — and they're threatening to post publicly. Both of those trip mandatory escalation under your SOP. I've drafted an acknowledgement response to buy time while your team investigates.",
    whyNotActed:
      "Payment disputes and public complaint threats both require human escalation under SOP. Issuing any credit or refund automatically here risks admitting liability before the charge is verified. This needs eyes on it.",
    draftResponse:
      "Hi [Customer], we hear you — and we're taking this seriously. I've personally flagged your case to our senior support team, who will be in touch within the hour. We're looking into the charge now and will not keep you waiting. Thank you for reaching out directly.",
    agentNotes:
      "Emotion signal: Angry. Reputation risk: High. Double-charge keyword detected. Public threat detected. All three trigger mandatory escalation. No financial action taken."
  }
} as const;
