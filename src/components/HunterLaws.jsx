function HunterLaws() {
  const laws = [
    "NEVER MISS A DAY. CONSISTENCY IS THE ONLY CHEAT CODE.",
    "PUSH PAST COMFORT. GROWTH LIVES ON THE OTHER SIDE.",
    "TRACK EVERYTHING. WHAT GETS MEASURED GETS MASTERED.",
    "NO EXCUSES. THE WEAK FIND REASONS, THE STRONG FIND WAYS.",
    "REST IS PART OF THE GRIND. RECOVER WITH INTENTION.",
    "ONE PERCENT BETTER EVERY DAY. COMPOUND YOUR GAINS.",
    "YOUR FUTURE SELF IS WATCHING. DON'T LET HIM DOWN.",
  ]

  return (
    <div className="laws-panel">
      <div className="laws-title">◈ LAWS OF THE HUNTER</div>
      {laws.map((law, index) => (
        <div key={index} className="law-item">
          <span className="law-number">0{index + 1}</span>
          <span className="law-text">{law}</span>
        </div>
      ))}
    </div>
  )
}

export default HunterLaws