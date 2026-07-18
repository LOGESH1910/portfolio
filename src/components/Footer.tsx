export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid rgba(255,255,255,.05)",
      padding: "28px 48px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 8,
      background: "#09090B",
    }}>
      <span style={{ fontSize: 12, color: "#27272A" }}>
        © {new Date().getFullYear()}{" "}
        <span style={{ color: "#EF4444", fontWeight: 600 }}>Logesh M</span>
      </span>
      <span style={{ fontSize: 12, color: "#27272A" }}>
        UI/UX Designer · Frontend Developer
      </span>
    </footer>
  );
}
