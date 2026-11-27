// Certificate artwork shown inside the viewer modal.

export const AWS_VALIDATION = "816c75165790425ba2004ba16440d93c";
// AWS's public verification form; visitors paste AWS_VALIDATION and submit it themselves.
export const AWS_VERIFY_URL = "https://cp.certmetrics.com/amazon/en/public/verify/credential";

export function AwsCert() {
  return (
    <div style={{ position: "absolute", inset: 0, containerType: "inline-size", background: "#232f3e", color: "#fff", fontFamily: "var(--f-open), var(--f-geist), Helvetica, sans-serif", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: "-12cqw", top: "-18cqw", width: "52cqw", height: "52cqw", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.06)" }} />
      <div style={{ position: "absolute", right: "-4cqw", top: "-10cqw", width: "36cqw", height: "36cqw", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.05)" }} />
      <div style={{ position: "absolute", inset: 0, padding: "7cqw 7cqw 6cqw", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.8cqw", fontSize: "4.2cqw", lineHeight: 1, letterSpacing: "-0.01em" }}>
          <span style={{ fontWeight: 700 }}>aws</span>
          <span style={{ width: "3.4cqw", height: "3.4cqw", background: "#ff9900", clipPath: "polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ width: "1.5cqw", height: "0.8cqw", borderLeft: "0.45cqw solid #fff", borderBottom: "0.45cqw solid #fff", transform: "translateY(-0.2cqw) rotate(-45deg)" }} />
          </span>
          <span style={{ fontWeight: 300 }}>certified</span>
        </div>
        <span style={{ marginTop: "6cqw", fontSize: "6.4cqw", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.01em" }}>Ashika Shrestha</span>
        <span style={{ marginTop: "3.2cqw", fontSize: "2.9cqw", lineHeight: 1.3 }}>AWS Certified Solutions Architect – Associate</span>
        <span style={{ marginTop: "1.4cqw", fontSize: "1.6cqw", letterSpacing: "0.22em", textTransform: "uppercase", color: "#ff9900", fontWeight: 600 }}>SAA-C03</span>
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "1.4cqw", padding: "3cqw 4.6cqw", border: "0.22cqw solid #ff9900", borderRadius: "0.4cqw" }}>
          <span style={{ display: "flex", flexWrap: "wrap", gap: "0.8cqw", fontSize: "2.1cqw", alignItems: "baseline" }}>
            <span style={{ fontWeight: 700, letterSpacing: "0.02em" }}>VALIDATION NUMBER:</span>
            <span style={{ fontFamily: "ui-monospace,'SF Mono',Menlo,monospace", fontSize: "1.95cqw" }}>{AWS_VALIDATION}</span>
          </span>
          <span style={{ display: "flex", flexWrap: "wrap", gap: "0.8cqw", fontSize: "2.1cqw", alignItems: "baseline" }}>
            <span style={{ fontWeight: 700, letterSpacing: "0.02em" }}>VALIDATE AT:</span>
            <a href={AWS_VERIFY_URL} target="_blank" rel="noopener" style={{ color: "#ff9900", textDecoration: "underline", textUnderlineOffset: "0.4cqw" }}>aws.amazon.com/verification</a>
          </span>
        </div>
        <div style={{ marginTop: "3cqw", display: "flex", flexWrap: "wrap", gap: "1cqw 6cqw", fontSize: "1.8cqw" }}>
          <span style={{ display: "flex", gap: "0.8cqw" }}><b>Issue Date:</b><span>July 12, 2026</span></span>
          <span style={{ display: "flex", gap: "0.8cqw" }}><b>Expiration Date:</b><span>July 12, 2029</span></span>
        </div>
      </div>
    </div>
  );
}

export function DataCampCert({ date, course, completed }: { date: string; course: string; completed: string }) {
  const small = { fontSize: "1.6cqw", color: "#6b6b68" };
  return (
    <div style={{ position: "absolute", inset: 0, containerType: "inline-size", background: "#fdfcfa", color: "#2b2b2b", fontFamily: "var(--f-newsreader), Georgia, serif", boxShadow: "inset 0 0 0 14px #fdfcfa,inset 0 0 0 15px #cfccc4,inset 0 0 0 19px #fdfcfa,inset 0 0 0 20px #e2dfd8" }}>
      <div style={{ position: "absolute", inset: 0, padding: "9cqw 9cqw 7cqw", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4cqw" }}>
          <span style={{ fontFamily: "var(--f-geist), sans-serif", fontSize: "3.4cqw", fontWeight: 600, letterSpacing: "-0.01em" }}>DataCamp</span>
          <span style={{ fontSize: "1.7cqw", letterSpacing: "0.3em", textTransform: "uppercase", textAlign: "right", lineHeight: 1.5 }}>Course<br />Completion</span>
        </div>
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "1.6cqw" }}>
          <span style={{ ...small, letterSpacing: "0.04em" }}>{date}</span>
          <span style={{ fontSize: "5.2cqw", letterSpacing: "0.03em", lineHeight: 1 }}>Ashika Shrestha</span>
          <span style={small}>has successfully completed</span>
          <span style={{ fontSize: "3cqw", lineHeight: 1.2 }}>{course}</span>
          <span style={small}>an online course offered through DataCamp</span>
        </div>
        <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "4cqw", paddingTop: "4cqw", borderTop: "1px solid #e2dfd8", fontFamily: "var(--f-geist), sans-serif", fontSize: "1.5cqw", color: "#55554f" }}>
          <span>DataCamp</span>
          <span>{completed}</span>
        </div>
      </div>
    </div>
  );
}
