import { useEffect, useState, type FormEvent, type ReactNode } from 'react'

const github = 'https://github.com/MwanziaBri'
const linkedin = 'https://linkedin.com/in/brianmwanzia'
const contactAlias = '678216gif@mozmail.com'
const contactApi = 'https://portfolio-contact.brayolito05.workers.dev'
const registry = 'https://scr.istqb.org/?name=mwanzia&number=&orderBy=relevancy&orderDirection=&dateStart=&dateEnd=&expiryStart=&expiryEnd=&certificationBody=&examProvider=&certificationLevel=&country='
const nav = [['expertise', 'What I do'], ['work', 'Work'], ['about', 'About']] as const
const steps = [
  ['Plan', 'scope and test plan', 'Define what done looks like, then write the checks that will prove it.'],
  ['Build', 'apps and workflows', 'Build the user flow and the tools people need to run it.'],
  ['Integrate', 'APIs and data flows', 'Connect services and check what happens when requests fail, time out, or repeat.'],
  ['Test', 'API, UI and edge cases', 'Check the happy path, then test the paths users aren’t supposed to take.'],
  ['Report', 'findings, written up', 'Document what passed, what needs attention, and what is safe to release.'],
] as const
const expertise = [
  ['TEST', 'Quality assurance', 'Test plans, exploratory testing, and API checks that help teams understand release risks.', '✓'],
  ['AUTOMATE', 'Test automation', 'Browser regression checks in CI to catch issues before changes merge.', '↻'],
  ['SUPPORT', 'Integration support & troubleshooting', 'At Pesapal, I delivered 80+ merchant website integrations, tested payment flows across different platforms, and worked with developers to resolve merchant issues.', '↔'],
  ['BUILD', 'Software development', 'Web apps, admin tools, and mobile experiences built around how people use them.', '</>'],
] as const
const filters = ['All projects', 'Development', 'QA & testing', 'Automation'] as const
type Filter = typeof filters[number]
type Project = { id: string; type: string; title: string; description: string; tags: string[]; categories: Filter[]; link?: string; caseStudy?: { result: string; context: string; contribution: string } }
const projects: Project[] = [
  {
    id: 'frameworks', type: 'FEATURED CASE STUDY · PESAPAL', title: 'Test frameworks for web and APIs',
    description: 'Quarterly releases needed repeatable checks for web and API flows, with test cases and runs tracked in Xray.',
    tags: ['Playwright', 'Postman', 'Xray'], categories: ['QA & testing', 'Automation'],
    caseStudy: {
      result: '60% → 80%',
      context: 'Test coverage in one quarter after moving QA planning earlier in the development cycle.',
      contribution: 'I built role-based API smoke tests in Postman and automated API and browser regression checks with Postman and Playwright.',
    },
  },
  { id: 'browser', type: 'PUBLIC CODE SAMPLE · TEST AUTOMATION', title: 'Browser tests that run on every push', description: 'An automated browser test suite wired into CI, checking each change before it merges.', tags: ['Playwright', 'CI'], categories: ['QA & testing', 'Automation'], link: `${github}/playwright-ci` },
  { id: 'testhub', type: 'SIDE PROJECT · IN DEVELOPMENT', title: 'TestHub, test management inside Jira', description: 'A Jira app for test cases, plans, runs and defects, with requirement coverage. AI assistants can work with it directly through MCP.', tags: ['Atlassian Forge', 'Jira', 'MCP'], categories: ['Development', 'QA & testing'] },
  { id: 'jungle', type: 'CLIENT PROJECT · BUILT AND TESTED', title: 'Jungle Puzzle, an Android picture game', description: 'Picture puzzles of real places around the world, with coins, weekly leagues and a daily challenge. Now in closed testing on Google Play.', tags: ['Android', 'Kotlin', 'Laravel'], categories: ['Development', 'QA & testing'] },
  { id: 'pharmacy', type: 'SIDE PROJECT · BUILT AND TESTED', title: 'Pharmacy sales app with mobile money checkout', description: 'A pharmacy app that takes mobile money at the counter and records the sale once the payment is confirmed.', tags: ['Laravel', 'Livewire', 'Filament', 'Mobile money'], categories: ['Development'] },
]
const credentials = [
  ['ISTQB Certified Tester, Foundation Level', 'ISTQB', registry],
  ['LFS250: Kubernetes and Cloud Native Essentials', 'The Linux Foundation · Course'],
  ['AI Literacy', 'IBM SkillsBuild'],
  ['BSc Computer Science', 'The Co-operative University of Kenya'],
]
const courses = [
  ['Performance Testing Foundations', '2025'],
  ['API Testing Foundations', '2025'],
  ['Leveraging AI for Security Testing', '2024'],
  ['The Cybersecurity Threat Landscape', '2024'],
  ['Test Automation Foundations', '2024'],
  ['Programming Foundations: Beyond the Fundamentals', '2023'],
]
const tools = ['PHP', 'Laravel', 'Livewire', 'Filament', 'MySQL', 'Postman', 'Playwright', 'Git', 'Jira', 'Xray']
const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-20'
const pad = 'py-14 sm:py-[76px]'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 font-strong text-[0.9375rem] font-semibold text-on-accent transition motion-safe:hover:-translate-y-0.5 hover:shadow-[0_5px_22px_var(--glow)] sm:px-5'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line bg-panel px-4 py-2.5 font-strong text-[0.9375rem] font-semibold hover:border-accent hover:text-accent sm:px-5'
const textLink = 'inline-flex min-h-11 items-center gap-2 rounded-sm font-medium transition-colors hover:text-accent hover:underline underline-offset-4'
const label = 'font-code text-xs leading-relaxed tracking-[.1em] text-accent'
const subheading = 'font-code text-sm leading-relaxed tracking-[.1em] text-accent'

function Arrow({ children = '↗' }: { children?: ReactNode }) {
  return <span aria-hidden="true" className="font-symbol">{children}</span>
}

function External({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children} <Arrow /></a>
}

function Tags({ values }: { values: string[] }) {
  return <ul className="flex flex-wrap gap-2">{values.map(value => <li key={value} className="rounded-md border border-line bg-raised px-2.5 py-1 font-code text-xs text-muted">{value}</li>)}</ul>
}

function Heading({ eyebrow, children, id }: { eyebrow: string; children: ReactNode; id: string }) {
  return <div className="space-y-3"><p className={label}>{eyebrow}</p><h2 id={id} className="font-display text-[1.75rem] font-bold leading-[1.1] sm:text-[2.25rem]">{children}</h2></div>
}

type ContactStatus = 'idle' | 'sending' | 'sent' | 'failed' | 'limited'

function ContactForm() {
  const [status, setStatus] = useState<ContactStatus>('idle')
  const [draft, setDraft] = useState('')
  const field = 'mt-2 block min-h-11 w-full rounded-md border border-muted bg-canvas px-3 py-2.5 text-base text-ink focus-visible:outline-accent'

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const payload = { name: value('name'), email: value('email'), message: value('message'), website: value('website') }
    const body = `${payload.message}\r\n\r\nFrom: ${payload.name}\r\nReply email: ${payload.email}`
    setDraft(`mailto:${contactAlias}?subject=${encodeURIComponent('Portfolio inquiry')}&body=${encodeURIComponent(body)}`)
    setStatus('sending')
    try {
      const response = await fetch(contactApi, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (response.ok) form.reset()
      setStatus(response.ok ? 'sent' : response.status === 429 ? 'limited' : 'failed')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form aria-labelledby="contact-form-title" aria-describedby="contact-form-help" onSubmit={send} onInput={() => { if (status !== 'sending') setStatus('idle') }} className="relative min-w-0 space-y-5 rounded-xl border border-line bg-panel p-5 sm:p-6">
      <div>
        <h3 id="contact-form-title" className="font-display text-[1.375rem] font-bold">Let’s work on a project</h3>
        <p id="contact-form-help" className="mt-1 text-sm leading-relaxed text-muted">Your message comes straight to my inbox. I’ll reply to the email address you give.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="min-w-0 text-sm text-ink">Name<input className={field} name="name" autoComplete="name" required maxLength={100} /></label>
        <label className="min-w-0 text-sm text-ink">Email<input className={field} name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label className="block text-sm text-ink">Message<textarea className={`${field} resize-y`} name="message" required rows={4} maxLength={1000} /></label>
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button type="submit" aria-disabled={status === 'sending'} className={`${primary} cursor-pointer aria-disabled:cursor-wait`}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
      <div role="status" className="text-sm leading-relaxed text-muted">
        {status === 'sent' && <span className="text-accent">Thanks, your message is on its way to me.</span>}
        {status === 'limited' && <>That’s a few messages in a row. Please wait a minute and try again.</>}
        {status === 'failed' && <>Your message wasn’t sent. You can <a className="text-accent underline" href={draft}>open it as an email draft</a> or contact me on LinkedIn.</>}
      </div>
    </form>
  )
}

function Pipeline() {
  const [activeStep, setActiveStep] = useState<number | null>(null)
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-panel shadow-[0_18px_52px_-24px_var(--shadow)]">
      <div className="flex items-center justify-between gap-2 border-b border-line bg-raised px-4 py-3.5 font-code text-xs text-muted sm:px-5">
        <span aria-hidden="true" className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-accent" />
          <span className="size-2 rounded-full border border-muted" />
          <span className="size-2 rounded-full border border-muted" />
        </span>
        <span>feature <Arrow>→</Arrow> production</span>
      </div>
      <div className="p-4 sm:p-5">
        <p className="flex min-w-0 items-start gap-2 rounded-md border border-line border-l-[3px] border-l-accent bg-command-surface px-3 py-3 font-code text-base font-normal leading-6 text-command-ink">
          <span aria-hidden="true" className="shrink-0">$</span>
          <code className="min-w-0 font-code [overflow-wrap:anywhere]">ship --with-confidence<span aria-hidden="true" className="ml-2 inline-block h-3.5 w-1.5 bg-current align-[-1px] motion-safe:animate-[cursor-blink_1.1s_step-end_3]" /></code>
        </p>
        <p id="pipeline-label" className="mt-3 font-code text-xs tracking-[.07em] text-muted">HOW A FEATURE LEAVES MY DESK</p>
        <ol aria-labelledby="pipeline-label" className="mt-3">
          {steps.map(([name, caption], i) => <li key={name} className="border-b border-line">
            <button type="button" aria-pressed={activeStep === i} aria-controls="pipeline-status" onClick={() => setActiveStep(activeStep === i ? null : i)} className="group grid min-h-11 w-full cursor-pointer grid-cols-[1.25rem_4.75rem_minmax(0,1fr)_auto] items-center gap-2 rounded px-1.5 py-2 text-left transition-colors hover:bg-raised aria-pressed:bg-signal sm:grid-cols-[1.5rem_5.5rem_minmax(0,1fr)_auto] sm:gap-3">
              <span className="font-code text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-strong text-[0.875rem] font-semibold group-aria-pressed:text-accent">{name}</span>
              <span className="font-code text-xs text-muted sm:text-sm">{caption}</span>
              <span aria-hidden="true" className="text-accent">{activeStep === i ? '−' : '+'}</span>
            </button>
          </li>)}
        </ol>
        <p id="pipeline-status" aria-live="polite" className="mt-4 flex min-h-[64px] items-center rounded-md border border-line bg-signal px-3 py-2 font-code text-xs leading-relaxed text-accent">
          {activeStep === null ? 'BUILT TO WORK. TESTED TO LAST.' : steps[activeStep][2]}
        </p>
      </div>
    </div>
  )
}

const demoChecks = ['Open the page', 'Submit the form', 'Verify the result']

function TestRun() {
  const [run, setRun] = useState(-1)
  const running = run >= 0 && run < demoChecks.length
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setRun(run + 1), 450)
    return () => window.clearTimeout(timer)
  }, [run, running])
  return (
    <div className="min-w-0 rounded-lg border border-line bg-raised p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-code text-xs text-muted"><span>PLAYWRIGHT / CI</span><span className="rounded border border-line bg-panel px-2 py-0.5 text-accent">SIMULATION</span></div>
      <p className="mb-3 mt-2 font-display text-[1.375rem] font-bold leading-tight">Browser regression</p>
      <ol className="rounded-md border border-line bg-panel px-3">
        {demoChecks.map((check, i) => <li key={check} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-line py-2.5 last:border-b-0"><span className="text-sm">{check}</span><span className={`font-code text-xs ${i < run ? 'text-accent' : 'text-muted'}`}>{i < run ? 'Passed' : i === run ? 'Running…' : 'Queued'}</span></li>)}
      </ol>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3">
        <button type="button" aria-disabled={running} onClick={() => { if (!running) setRun(0) }} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm font-strong text-sm font-semibold text-accent hover:underline aria-disabled:cursor-wait"><Arrow>↻</Arrow> {running ? 'Running checks…' : run === demoChecks.length ? 'Run again' : 'Run demo'}</button>
        <p role="status" className="font-code text-xs text-muted">{Math.max(0, run)} / {demoChecks.length} checks passed</p>
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const caseStudy = project.caseStudy
  return (
    <article className={`group relative grid items-center gap-6 rounded-xl border border-line bg-panel p-5 transition duration-300 hover:border-accent sm:p-6 ${caseStudy ? 'sm:col-span-2 lg:grid-cols-[1.3fr_1fr] lg:gap-9' : 'content-start motion-safe:hover:-translate-y-1'}`}>
      <div className="min-w-0 space-y-3">
        <p className={label}>{project.type}</p>
        <h3 className={`font-display font-bold leading-[1.12] ${caseStudy ? 'text-[1.5rem] md:text-[1.9375rem]' : 'text-[1.375rem] md:text-[1.4375rem]'}`}>{project.title}</h3>
        <p className="text-sm leading-relaxed text-muted">{project.description}</p>
        {caseStudy && <p className="text-sm leading-relaxed text-muted"><strong className="font-strong font-semibold text-ink">My contribution:</strong> {caseStudy.contribution}</p>}
        <Tags values={project.tags} />
        {project.link && <External href={project.link} className={`${textLink} font-strong text-sm font-semibold text-accent`}>View the code</External>}
        {project.id === 'browser' && <details className="border-t border-line pt-1">
          <summary className="min-h-11 cursor-pointer rounded-sm py-3 text-sm text-accent hover:underline">Preview the simulated test run</summary>
          <TestRun />
        </details>}
      </div>
      {caseStudy && <div className="rounded-lg border border-line bg-signal p-5 sm:p-6">
        <p className={label}>RESULT</p>
        <p className="my-2 font-display text-[clamp(1.75rem,7vw,3rem)] font-bold leading-tight text-accent">{caseStudy.result}</p>
        <p className="max-w-[32ch] text-sm leading-relaxed text-ink">{caseStudy.context}</p>
      </div>}
    </article>
  )
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [filter, setFilter] = useState<Filter>('All projects')
  const [year, setYear] = useState('all')
  const [active, setActive] = useState('')
  const [backgroundPaused, setBackgroundPaused] = useState(false)
  const page = projects.filter(project => filter === 'All projects' || project.categories.includes(filter))

  useEffect(() => {
    const sections = [...nav.map(([id]) => id), 'contact'].flatMap(id => {
      const node = document.getElementById(id)
      return node ? [node] : []
    })
    let frame = 0
    const update = () => {
      frame = 0
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const y = window.scrollY
      const visible = sections.filter(node => node.getBoundingClientRect().top <= 165)
      const current = y > 0 && y >= scrollable - 3 ? 'contact' : visible[visible.length - 1]?.id ?? ''
      setActive(current)
      document.documentElement.style.setProperty('--scroll-progress', `${scrollable > 0 ? Math.min(100, y / scrollable * 100) : 0}%`)
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        if (!motion.matches) entry.target.animate([{ transform: 'translateY(10px)' }, { transform: 'translateY(0)' }], { duration: 440, easing: 'cubic-bezier(.22,.61,.36,1)' })
      }
    }, { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <div id="top" data-theme={theme} className="min-h-dvh bg-canvas text-ink selection:bg-accent selection:text-on-accent">
      <a href="#main" className={`fixed left-4 top-4 z-50 -translate-y-24 focus:translate-y-0 ${primary}`}>Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-line bg-panel">
        <div className="border-b border-line bg-raised">
          <div className={`${wrap} flex items-center justify-between gap-2 text-muted`}>
            <span className="font-code text-xs tracking-[.06em]"><span className="hidden sm:inline">BM / ENGINEERING PORTFOLIO</span><span className="sm:hidden">NAIROBI, KENYA</span></span>
            <div role="group" aria-label="Color theme" className="flex items-center gap-1.5 font-code text-xs">
              {(['dark', 'light'] as const).map((mode, i) => <span className="flex items-center gap-1.5" key={mode}>
                {i === 1 && <span aria-hidden="true">/</span>}
                <button type="button" aria-pressed={theme === mode} onClick={() => setTheme(mode)} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded px-1.5 uppercase transition-colors hover:text-accent aria-pressed:text-accent">
                  <span aria-hidden="true" className={`size-1.5 rounded-full border border-current ${theme === mode ? 'bg-current' : 'bg-transparent'}`} />{mode}
                </button>
              </span>)}
            </div>
          </div>
        </div>
        <div className={`${wrap} flex min-h-[62px] items-center justify-between gap-2 py-2`}>
          <a href="#top" className="inline-flex min-h-11 items-center rounded font-display text-xl font-bold leading-none hover:text-accent">Brian Mwanzia</a>
          <nav aria-label="Page sections" className="flex items-center gap-5 lg:gap-7">
            {nav.map(([id, title]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className="hidden min-h-11 items-center rounded font-medium-face text-base font-medium hover:text-accent sm:inline-flex aria-[current=location]:text-accent">{title}</a>)}
            <a href="#contact" aria-current={active === 'contact' ? 'location' : undefined} className={primary}>Get in touch</a>
          </nav>
        </div>
        <div className="pointer-events-none absolute -bottom-px left-0 h-0.5 w-[var(--scroll-progress,0%)] bg-accent" aria-hidden="true" />
      </header>

      <main id="main" tabIndex={-1} className="scroll-mt-28">
        <section aria-labelledby="intro-title" className="relative isolate overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_87%_30%,var(--glow),transparent_55%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-3/5 bg-[radial-gradient(circle,var(--line)_1px,transparent_1px)] bg-size-[24px_24px] [mask-image:radial-gradient(ellipse_at_90%_38%,black,transparent_73%)]" />
          <svg aria-hidden="true" viewBox="0 0 830 500" fill="none" className="pointer-events-none absolute -bottom-1 -right-24 -z-10 w-[540px] max-w-none text-accent sm:right-0 sm:w-[680px] lg:-right-12 lg:w-[min(65vw,960px)]">
            <g stroke="currentColor" opacity=".24" strokeWidth="1.25" strokeLinejoin="round">
              <path d="M29 368h83l46 46h97l42 42h297l43-43h161" />
              <path d="M77 478h102l22-22h96m-42-42 45-45h92" />
              <path d="M474 92h86l43-43h163l32 32h32M603 49l31 31h97" />
              <path d="M513 420h68l35-35h214" />
              <path d="M729 413v28l34 34h67M158 414l-26 26h-65" />
            </g>
            <g fill="var(--base)" stroke="currentColor" opacity=".48" strokeWidth="1.5">
              <circle cx="29" cy="368" r="4" /><circle cx="77" cy="478" r="4" /><circle cx="67" cy="440" r="3" />
              <circle cx="392" cy="369" r="4" /><circle cx="474" cy="92" r="4" /><circle cx="731" cy="80" r="3" />
              <circle cx="513" cy="420" r="3" /><circle cx="729" cy="413" r="4" /><circle cx="798" cy="413" r="4" />
              <path d="m637 407 6 6-6 6-6-6z" />
            </g>
            <path d="M29 368h83l46 46h97l42 42h297l43-43h161" pathLength="100" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 100" strokeDashoffset="12" opacity="0" style={{ animationPlayState: backgroundPaused ? 'paused' : 'running' }} className="motion-safe:animate-[trace-signal_6s_linear_infinite]" />
          </svg>
          <button type="button" onClick={() => setBackgroundPaused(paused => !paused)} className="absolute bottom-1 right-5 hidden min-h-11 cursor-pointer items-center rounded-md px-2 text-sm text-muted hover:text-accent motion-safe:inline-flex sm:right-10 xl:right-20">
            {backgroundPaused ? 'Resume animation' : 'Pause animation'}
          </button>
          <div className={`${wrap} grid items-center gap-9 pb-14 pt-12 sm:pb-20 sm:pt-[72px] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] xl:grid-cols-[minmax(0,1fr)_480px] xl:gap-[72px]`}>
            <div className="space-y-6 sm:space-y-7 motion-safe:animate-[arrive_600ms_ease-out_both]">
              <p className={`${label} flex items-center gap-2.5`}><span aria-hidden="true" className="hidden h-px w-5 shrink-0 bg-accent sm:inline-block" />QA ENGINEER · TEST AUTOMATION &amp; INTEGRATION SUPPORT</p>
              <h1 id="intro-title" className="font-display text-[clamp(1.5rem,8.2vw,2.625rem)] font-bold leading-[1.08] tracking-[-.035em] sm:text-[3.25rem] lg:text-[clamp(2rem,3.9vw,3.75rem)]">
                I <span className="text-accent">test</span> software.<br /><span className="whitespace-nowrap">I build tools and apps.</span>
              </h1>
              <p className="max-w-[590px] text-base leading-[1.5] text-muted sm:text-[1.125rem]">I’m a QA engineer with 3+ years of experience at Pesapal. I test critical web, mobile, and API flows, automate regression checks with Playwright and Postman, and help developers diagnose integration issues.</p>
              <div className="flex flex-wrap gap-3"><a href="#work" className={`${primary} w-full sm:w-auto`}>Explore my work <Arrow>↓</Arrow></a><External href={linkedin} className={`${secondary} flex-1 sm:flex-none`}>LinkedIn</External><External href={github} className={`${secondary} flex-1 sm:flex-none`}>GitHub</External></div>
            </div>
            <div className="min-w-0 motion-safe:animate-[arrive_720ms_ease-out_both]"><Pipeline /></div>
          </div>
        </section>

        <section id="expertise" aria-labelledby="expertise-title" className="scroll-mt-28 border-y border-line bg-panel">
          <div className={`${wrap} ${pad}`}>
            <div data-reveal><Heading eyebrow="01 / WHAT I DO" id="expertise-title">From first commit to release</Heading></div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {expertise.map(([verb, title, description, icon], i) => <article data-reveal key={verb} className="group rounded-lg border border-line bg-canvas p-5 transition-colors hover:border-accent xl:p-6">
                <div className="mb-4 flex items-center justify-between"><span aria-hidden="true" className="grid size-9 place-items-center rounded-md bg-signal font-code text-base text-accent">{icon}</span><span aria-hidden="true" className="font-code text-xs text-muted">0{i + 1}</span></div>
                <p className={label}>{verb}</p><h3 className="mb-2 mt-1.5 font-display text-xl font-bold leading-tight">{title}</h3><p className="text-sm leading-relaxed text-muted">{description}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title" className="scroll-mt-28">
          <div className={`${wrap} ${pad}`}>
            <div data-reveal><Heading eyebrow="02 / SELECTED WORK" id="work-title">Things I’ve built and tested</Heading></div>
            <div className="my-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
              <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
                {filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className="min-h-11 cursor-pointer rounded-full border border-line bg-panel px-3.5 font-medium-face text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent aria-pressed:border-accent aria-pressed:bg-signal aria-pressed:text-accent">{item}</button>)}
              </div>
              <p role="status" className="font-code text-xs text-muted">{page.length} / {projects.length} projects</p>
            </div>
            <div key={filter} className="grid gap-4 sm:grid-cols-2 sm:gap-5 motion-safe:animate-[arrive_280ms_ease-out_both]">{page.map(project => <ProjectCard key={project.id} project={project} />)}</div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="scroll-mt-28 border-y border-line bg-panel">
          <div className={`${wrap} ${pad} grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-16`}>
            <div data-reveal className="space-y-3">
              <p className={label}>03 / ABOUT</p><h2 id="about-title" className="font-display text-[2rem] font-bold leading-[1.1] sm:text-[2.625rem]">A tester who<br />also ships.</h2>
            </div>
            <div className="min-w-0 space-y-8">
              <div className="space-y-3">
                <p className="text-[1.125rem] leading-relaxed text-muted">I started in QA, testing payment products and supporting merchant integrations. I still lead with QA, and I’m growing my software development and cloud skills by building web apps and tools and learning Kubernetes and cloud-native fundamentals.</p>
                <p className="text-[1.125rem] leading-relaxed text-muted">I use AI to draft test cases and surface risks, then check the suggestions against requirements and what the product actually does.</p>
              </div>
              <div data-reveal>
                <h3 className={subheading}>CREDENTIALS</h3>
                <ul className="mt-2">{credentials.map(([title, issuer, link]) => <li key={title} className="flex items-center justify-between gap-3 border-b border-line py-3">
                  <div><p className="font-medium-face text-base font-medium sm:text-[1.0625rem]">{title}</p><p className="mt-0.5 text-sm text-muted">{issuer}</p></div>
                  {link && <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${title}`} className={`${textLink} shrink-0 font-strong text-sm font-semibold text-accent`}>Verify <Arrow /></a>}
                </li>)}</ul>
              </div>
              <div data-reveal>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><h3 className={subheading}>LINKEDIN LEARNING</h3><select aria-label="Filter courses by year" value={year} onChange={event => setYear(event.target.value)} className="min-h-11 cursor-pointer rounded-md border border-line bg-canvas px-2.5 text-sm text-ink"><option value="all">All years</option>{[...new Set(courses.map(course => course[1]))].map(item => <option key={item}>{item}</option>)}</select></div>
                <ul aria-live="polite" className="space-y-3">{courses.filter(course => year === 'all' || course[1] === year).map(([title, date]) => <li key={title} className="flex items-baseline justify-between gap-4 text-base leading-snug sm:text-[1.0625rem]"><span>{title}</span><span className="font-code text-sm text-muted">{date}</span></li>)}</ul>
              </div>
              <div data-reveal className="space-y-3"><h3 className={subheading}>THE TOOLKIT</h3><Tags values={tools} /></div>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-28 bg-[radial-gradient(ellipse_at_100%_100%,var(--glow),transparent_60%)]">
          <div className={`${wrap} ${pad} grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12`} data-reveal>
            <div className="min-w-0">
              <p className={label}>04 / LET’S TALK</p>
              <h2 id="contact-title" className="mb-4 mt-3 font-display text-[1.875rem] font-bold leading-[1.1] tracking-[-.025em] sm:text-[3.125rem]">Building something new?<br className="hidden sm:block" /> Making something better?</h2>
              <p className="text-[1.125rem] leading-relaxed text-muted">I’d be glad to talk about QA and test automation roles, or projects that need help with testing and integrations.</p>
              <div className="mt-5">
                <h3 className={label}>A GOOD FIRST MESSAGE</h3>
                <ul className="mt-2 divide-y divide-line border-y border-line">
                  {[
                    ['Hiring for QA?', 'Tell me about the team, the role, and what you need tested.'],
                    ['Working on a project?', 'Tell me what you’re building, where you need help, and when you’d like to start.'],
                  ].map(([title, description], index) => (
                    <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 py-3">
                      <span aria-hidden="true" className="mt-0.5 grid size-7 place-items-center rounded-md bg-signal font-code text-xs text-accent">0{index + 1}</span>
                      <div>
                        <p className="font-strong text-sm font-semibold">{title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex flex-wrap gap-4 sm:gap-6"><External href={linkedin} className={primary}>Message me on LinkedIn</External><External href={github} className={`${textLink} px-1 font-medium-face text-[0.9375rem]`}>GitHub</External></div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-5 gap-y-1 py-3 text-sm text-muted`}>
          <p>Brian Mwanzia / QA engineer and developer</p><p>Nairobi, Kenya</p>
          <a href="#top" className={`${textLink} text-accent`}>Back to top <Arrow>↑</Arrow></a>
        </div>
      </footer>
    </div>
  )
}
