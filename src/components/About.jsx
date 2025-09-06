export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="grid items-center gap-10 md:grid-cols-1">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Youssef Ehab </h1>
          <p className="mt-1 text-lg text-slate-600">Ml & Ai engineer</p>
          <p className="mt-4 max-w-2xl text-slate-700">
            I am a Machine Learning and AI Engineer specializing in building intelligent systems that turn data into actionable insights.
I design and implement advanced algorithms to solve complex problems and drive innovation through artificial intelligence.
          </p>
          <div className="mt-5 flex gap-3">
            <a className="btn" href="#projects">View Projects</a>
            <a className="btn btn-outline" href="#contact">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  )
}
