const projects = [
  {
    title: '🧠 SmartVision',
    image: '/smartvision.jpg',
    description: 'An AI-powered image classification app that recognizes objects,animals, and scenes in real-time using deep learning',
    link: '#'
  },
  {
    title: '💬 ChatSense',
    image: '/chatsense.jpg',
    description: 'A natural language processing chatbot that understands user queries, performs sentiment analysis, and provides intelligent responses',
    link: '#'
  },
  {
    title: '📊 Predictify',
    image: '/predictify.jpg',
    description: 'A machine learning tool that predicts stock market trends based on historical data and sentiment analysis from news sources',
    link: '#'
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-20">
      <h2 className="text-2xl font-bold">Projects</h2>
      <p className="mt-2 text-slate-600">A few things I’ve built recently.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="group card overflow-hidden">
            <a href={p.link} target="_blank" rel="noreferrer">
              <img src={p.image} alt={p.title} className="h-44 w-full object-cover transition group-hover:scale-[1.02]" />
            </a>
            <div className="p-4">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{p.description}</p>
              <div className="mt-3">
                <a href={p.link} className="text-sm font-medium text-slate-700 underline underline-offset-4 hover:text-slate-900">View Project</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
