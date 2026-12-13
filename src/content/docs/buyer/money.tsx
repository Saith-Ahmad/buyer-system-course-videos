/* Generated from the original HTML guide (scripts/convert-docs.mjs). Edit freely. */

export default function DocMoney() {
  return (
    <><header className="d-hero d-small"><div className="d-wrap"><div className="d-eyebrow">Reference</div><h1>Money: 4 payments</h1>
<p>Two payments go to you (your fee). Two go to the title company (the house). The system reminds, but no money moves through it.</p></div></header>
<div className="d-wrap">
<div className="d-howcard"><svg className="d-wide" viewBox="0 0 900 220" role="img" aria-label="The 4 payments on a timeline">
  <rect x="40" y="112" width="820" height="16" rx="8" style={{"fill":"var(--line)"} as React.CSSProperties} />
  <rect x="40" y="112" width="270" height="16" rx="8" style={{"fill":"var(--green-line)"} as React.CSSProperties} />
  <text x="175" y="146" textAnchor="middle" fontSize="11" fontFamily="Inter,sans-serif" style={{"fill":"var(--green-fg)"} as React.CSSProperties}>fee refundable until Step 2</text>
  <circle cx="89.19999999999999" cy="120" r="11" style={{"fill":"var(--green-fg)"} as React.CSSProperties} /><text x="89.19999999999999" y="125" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="Inter,sans-serif" style={{"fill":"var(--surface)"} as React.CSSProperties}>1</text>
<line x1="89.19999999999999" y1="108" x2="89.19999999999999" y2="62" strokeWidth="1.5" strokeDasharray="3 3" style={{"stroke":"var(--green-fg)"} as React.CSSProperties} />
<text x="89.19999999999999" y="40" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="Sora,sans-serif" style={{"fill":"var(--fg)"} as React.CSSProperties}>Initial fee</text>
<text x="89.19999999999999" y="57" textAnchor="middle" fontSize="12" fontFamily="Inter,sans-serif" style={{"fill":"var(--muted)"} as React.CSSProperties}>New Client · to you</text><circle cx="466.4" cy="120" r="11" style={{"fill":"var(--teal-fg)"} as React.CSSProperties} /><text x="466.4" y="125" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="Inter,sans-serif" style={{"fill":"var(--surface)"} as React.CSSProperties}>2</text>
<line x1="466.4" y1="132" x2="466.4" y2="163" strokeWidth="1.5" strokeDasharray="3 3" style={{"stroke":"var(--teal-fg)"} as React.CSSProperties} />
<text x="466.4" y="175" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="Sora,sans-serif" style={{"fill":"var(--fg)"} as React.CSSProperties}>Earnest money</text>
<text x="466.4" y="192" textAnchor="middle" fontSize="12" fontFamily="Inter,sans-serif" style={{"fill":"var(--muted)"} as React.CSSProperties}>Under Contract · to the title company</text><circle cx="663.1999999999999" cy="120" r="11" style={{"fill":"var(--teal-fg)"} as React.CSSProperties} /><text x="663.1999999999999" y="125" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="Inter,sans-serif" style={{"fill":"var(--surface)"} as React.CSSProperties}>3</text>
<line x1="663.1999999999999" y1="108" x2="663.1999999999999" y2="62" strokeWidth="1.5" strokeDasharray="3 3" style={{"stroke":"var(--teal-fg)"} as React.CSSProperties} />
<text x="663.1999999999999" y="40" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="Sora,sans-serif" style={{"fill":"var(--fg)"} as React.CSSProperties}>Down payment</text>
<text x="663.1999999999999" y="57" textAnchor="middle" fontSize="12" fontFamily="Inter,sans-serif" style={{"fill":"var(--muted)"} as React.CSSProperties}>2 days before closing · to the title company</text><circle cx="827.1999999999999" cy="120" r="11" style={{"fill":"var(--green-fg)"} as React.CSSProperties} /><text x="827.1999999999999" y="125" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="Inter,sans-serif" style={{"fill":"var(--surface)"} as React.CSSProperties}>4</text>
<line x1="827.1999999999999" y1="132" x2="827.1999999999999" y2="163" strokeWidth="1.5" strokeDasharray="3 3" style={{"stroke":"var(--green-fg)"} as React.CSSProperties} />
<text x="827.1999999999999" y="175" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="Sora,sans-serif" style={{"fill":"var(--fg)"} as React.CSSProperties}>Fee balance</text>
<text x="827.1999999999999" y="192" textAnchor="middle" fontSize="12" fontFamily="Inter,sans-serif" style={{"fill":"var(--muted)"} as React.CSSProperties}>Closing · to you</text>
</svg></div>
<div className="d-paygrid">
  <div className="d-pay d-you"><span className="d-pnum">1</span><b>Initial fee</b><small>to you · at New Client</small><p>Paid when the buyer signs your fee agreement. Refundable only before Step 2 (acceptance). Amount set once in your settings.</p></div>
  <div className="d-pay d-house"><span className="d-pnum">2</span><b>Earnest money</b><small>to the title company · Under Contract</small><p>A good-faith deposit when the contract is signed, often 1 to 3% of the price. Held in escrow and counted toward the down payment at closing.</p></div>
  <div className="d-pay d-house"><span className="d-pnum">3</span><b>Down payment</b><small>to the title company · 2 days before closing</small><p>The larger payment. The title company confirms the exact amount (earnest money already counts toward it).</p></div>
  <div className="d-pay d-you"><span className="d-pnum">4</span><b>Fee balance</b><small>to you · at closing</small><p>The rest of your fee. You get a task to collect it. Amount set once in your settings.</p></div>
</div>
<div className="d-rulebox"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /><path d="M12 9v4M12 17h.01" /></svg><div><b>Wire fraud warning.</b> Every message about sending money tells the buyer to confirm payment instructions by phone with the title company before sending anything. Never send wiring instructions yourself by email.</div></div>
</div></>
  );
}
