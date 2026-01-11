function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10 md:px-10">
        <header className="mb-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="Company logo"
              className="h-10 w-10 rounded-full border border-slate-700 bg-slate-900 object-cover"
            />
            <span className="text-lg font-bold tracking-tight text-slate-100">
              RD Corps
            </span>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-2 text-sm font-medium text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Let&apos;s talk
          </a>
        </header>

        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
            Information Technology · Software House
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            Your partner for mobile, web, and custom software.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 md:text-lg">
            We design, build, and maintain digital products — from mobile
            applications and modern web apps to bespoke software solutions
            tailored to your business.
          </p>
        </div>

        <main className="grid flex-1 gap-10 md:grid-cols-[1.4fr,1.8fr] md:items-start">
          <section className="space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-black/40">
              <h2 className="text-lg font-semibold text-slate-50">
                About our company
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                We are an information technology company focused on helping
                startups and enterprises ship reliable, scalable software. Our
                team covers the full lifecycle: discovery, design, development,
                and long-term maintenance.
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-4 text-xs text-slate-300 md:text-sm">
                <div>
                  <dt className="font-medium text-slate-100">Core focus</dt>
                  <dd className="mt-1 text-slate-300">
                    Mobile apps, web apps, and custom software.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-100">Engagements</dt>
                  <dd className="mt-1 text-slate-300">
                    End-to-end projects, dedicated teams, and consulting.
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          <section aria-label="Services" className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Services
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-md shadow-black/30">
                <h3 className="text-sm font-semibold text-slate-50 md:text-base">
                  Mobile app development
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 md:text-sm">
                  Native and cross-platform mobile apps with smooth UX, clean
                  architecture, and robust integrations with your existing
                  systems.
                </p>
                <ul className="mt-3 space-y-1 text-xs text-slate-400 md:text-sm">
                  <li>• iOS and Android</li>
                  <li>• API and backend integration</li>
                  <li>• App store readiness and maintenance</li>
                </ul>
              </article>

              <article className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-md shadow-black/30">
                <h3 className="text-sm font-semibold text-slate-50 md:text-base">
                  Web applications
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 md:text-sm">
                  Responsive web applications that are fast, secure, and easy to
                  maintain — from internal dashboards to customer-facing
                  platforms.
                </p>
                <ul className="mt-3 space-y-1 text-xs text-slate-400 md:text-sm">
                  <li>• Modern frontend frameworks</li>
                  <li>• Scalable APIs and microservices</li>
                  <li>• Cloud-native deployments</li>
                </ul>
              </article>

              <article className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-md shadow-black/30 md:col-span-2">
                <h3 className="text-sm font-semibold text-slate-50 md:text-base">
                  Custom software &amp; IT services
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 md:text-sm">
                  Bespoke solutions built around your workflows — including
                  integrations, automation, and ongoing technical support.
                </p>
                <ul className="mt-3 space-y-1 text-xs text-slate-400 md:text-sm">
                  <li>• System integration and modernization</li>
                  <li>• Technical consulting and architecture</li>
                  <li>• Long-term product maintenance</li>
                </ul>
              </article>
            </div>
          </section>
        </main>

        <footer
          id="contact"
          className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-500 md:mt-12 md:text-sm"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p>Ready to start a project or need a dedicated team?</p>
            <a
              href="mailto:dasukirohmat@gmail.com"
              className="text-sky-400 underline-offset-4 hover:underline"
            >
              dasukirohmat@gmail.com
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
