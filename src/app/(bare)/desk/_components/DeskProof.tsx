// Ported verbatim from the Lovable site (src/components/desk/DeskProof.tsx).
export const constructionProof = "A 22-person construction company runs its HR on a portal we built: time off, timesheets with job-site checks, onboarding forms and signed documents. That's roughly 500 hours a year, with no new hire.";

export function DeskProof() {
  return <section className="desk-light desk-section">
    <div className="desk-wide">
      <h2 className="desk-bar">FROM OUR WORK</h2>
      <div className="desk-proof-grid">
        <article className="desk-proof"><h3>ABOUT 10 HOURS A WEEK BACK</h3><p>{constructionProof}</p></article>
        <article className="desk-proof"><h3>$55K+ IN THE FIRST YEAR</h3><p>An expert-led training business was stuck in custom 1:1 work. We turned its framework into a live training, an evergreen course and a membership.</p></article>
      </div>
      <div className="desk-proof-link"><a href="/work">See the full case studies →</a></div>
    </div>
  </section>;
}
