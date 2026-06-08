const SKILLS = [
  "Swift",
  "Kotlin",
  "React Native",
  "Flutter",
  "Figma",
  "Xcode",
  "Android Studio",
  "CI / CD",
];

export default function SkillsMarquee() {
  const items = [...SKILLS, ...SKILLS];

  return (
    <div className="marquee relative border-y border-surface-border bg-surface py-4 overflow-hidden mb-16">
      <div className="marquee-track text-muted text-sm font-mono">
        {items.map((skill, i) => (
          <span key={i}>
            {skill} <span className="opacity-50">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
