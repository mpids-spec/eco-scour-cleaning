// Source of truth for client-supplied content. Templates must render a block
// only when its value is non-empty — see `has()` below. Never fabricate a
// missing value; leave it empty and note a TODO here instead.

export const business = {
  name: "Eco Scour Cleaning",
  city: "Calgary, AB (YYC)",
  phones: ["(000) 000-0001", "(000) 000-0002"],
  instagram: "example",
  domain: "https://ecoscourcleaning.ca",
  positioning:
    "Chemical-free, non-toxic cleaning with eco steam technology. Safe for babies, pets, and allergy-prone people. Fully insured.",
  services: [
    "Residential & Commercial",
    "Weekly / Bi-Weekly",
    "Deep Cleaning",
    "Move In / Move Out",
    "Post-Construction",
  ],

  // Unknown — leave empty until the client provides a real value.
  email: "",
  // Sample reviews for the portfolio copy.
  /** @type {{ name: string, text: string, date?: string }[]} */
  reviews: [
    { name: "Customer A", text: "Great service, on time and very thorough." },
    { name: "Customer B", text: "Friendly team and excellent attention to detail." },
    { name: "Customer C", text: "My home looked spotless. Highly recommended." },
  ],
  googleReviewsUrl: "", // link to the Google Business profile, if/when provided
  prices: "", // no real prices yet; Services phase shows "Custom quote" instead

  // Shown only when set.
  yearsInBusiness: "",
};

export function has(value) {
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "string") return value.trim().length > 0;
  return Boolean(value);
}
