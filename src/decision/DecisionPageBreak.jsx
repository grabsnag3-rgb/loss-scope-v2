export default function DecisionPageBreak() {
  return (
    <section
      aria-hidden="true"
      style={{
        position: "relative",
        height: "84px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "140px",
          height: "1px",
          background: "var(--line-soft)",
          opacity: 0.8,
        }}
      />

      <div
        style={{
          position: "relative",
          width: "88px",
          height: "36px",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: "40px",
            height: "20px",
            border: "1px solid rgba(255, 243, 220, 0.34)",
            borderRadius: "999px 999px 999px 999px / 999px 999px 999px 999px",
            transform: "translate(-95%, -50%) rotate(-18deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: "40px",
            height: "20px",
            border: "1px solid rgba(255, 243, 220, 0.34)",
            borderRadius: "999px 999px 999px 999px / 999px 999px 999px 999px",
            transform: "translate(-5%, -50%) rotate(18deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: "8px",
            height: "8px",
            border: "1px solid rgba(255, 243, 220, 0.34)",
            borderRadius: "999px",
            transform: "translate(-50%, -50%)",
            background: "rgba(255, 243, 220, 0.06)",
          }}
        />
      </div>
    </section>
  );
}