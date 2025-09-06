const skills = [
  { name: 'Python', emoji: '🐍' },
  { name: 'TensorFlow', emoji: '🔶' },
  { name: 'Scikit-learn', emoji: '🔵🟠' },
  { name: 'Natural Language Processing (NLP)', emoji: '💬' },
  { name: 'Deep Learning', emoji: '🧠' },
  { name: 'Data Analysis & Visualization', emoji: '📊' },
  { name: 'Accessibility', emoji: '♿' },
]

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <h2 className="text-2xl font-bold">Skills</h2>
      <p className="mt-2 text-slate-600">Some of the tools and technologies I use.</p>
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {skills.map((s) => (
          <li key={s.name} className="card p-4">
            <span className="text-2xl">{s.emoji}</span>
            <div className="mt-2 font-medium">{s.name}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}
