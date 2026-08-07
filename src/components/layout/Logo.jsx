function Logo() {
  return (
    <div className="px-6 pt-8 pb-16">
      <div className="flex items-center gap-4">
        {/* Accent Bar */}
        <div
          className="h-14 w-1 rounded-full"
          style={{
            background: "var(--accent)",
          }}
        />

        <div>
          <h1
            className="text-[38px] font-extrabold leading-tight tracking-tight"
            style={{
              color: "var(--text-primary)",
            }}
          >
            Crime<span style={{ color: "var(--accent)" }}>Lens</span>
          </h1>

          <p
            className="mt-2 text-sm tracking-wide"
            style={{
              color: "var(--text-secondary)",
            }}
          >
            Intelligence & Investigation System
          </p>
        </div>
      </div>
    </div>
  );
}

export default Logo;