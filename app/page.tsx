'use client'

import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUpRight, BookOpen, ChevronDown, CircleAlert, Eye, FileText, Gavel, Menu, Music2, Scale, Search, ShieldCheck, Sparkles, Users, X } from 'lucide-react'

const issues = [
  { id: 'training', number: '01', title: 'Training data', question: 'Can copyrighted music be used to train generative AI?', text: 'There is uncertainty around whether copyrighted music may be sourced and used for training without authorization.' },
  { id: 'fair-use', number: '02', title: 'Fair use', question: 'Does fair use apply to AI training?', text: 'Existing fair-use analysis in music cases offers context, but applying it to generative AI remains unsettled.' },
  { id: 'ownership', number: '03', title: 'Ownership', question: 'Who owns AI-generated music?', text: 'The question is where ownership and authorship should sit when a system, rather than a human musician alone, produces the output.' },
  { id: 'similarity', number: '04', title: 'Similarity', question: 'How similar can an output be?', text: 'The line between influence, imitation, and infringement is difficult to draw in a rapidly changing music landscape.' },
  { id: 'identity', number: '05', title: 'Artist identity', question: 'What protects style, voice, or identity?', text: 'Artist rights are central here, and protection may need to reach beyond ownership of a fixed musical work.' },
]

const sources = [
  ['1', 'Campos Valverde & Kaye', '“A safe, responsible, and profitable ecosystem of music”', 'New Media & Society, 2026', 'Analyzes perceptions and implementation of generative AI in the music industry.', 'https://doi.org/10.1177/14614448251411526'],
  ['2', 'D. Lim', 'Innovation and Artists’ Rights in the Age of Generative AI', 'SSRN, 2024', 'Frames the tension between technological innovation and artists’ rights.', 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4922596'],
  ['3', 'E. Lee & A. Moshirnia', 'Does Fair Use Matter? An Empirical Study of Music Cases', 'Southern California Law Review, 2020', 'Provides an empirical foundation for thinking about fair use in music cases.', ''],
  ['4', 'G. Beiner', 'Copyright in Music in US Interpretation', 'South Texas Law Review, 2019', 'Questions easy and nonsensical findings of copyright infringement in music.', ''],
  ['5', 'L. Shroff', 'AI & Copyright: A Case Study of the Music Industry', 'GRACE, 2024', 'Connects AI, copyright, and music-industry ethics.', 'https://doi.org/10.60690/7pqxkr18'],
  ['6', 'M. Der Manuelian', 'The Role of the Expert Witness in Music Copyright Infringement Cases', 'Fordham Law Review, 1988', 'Explains the role of expert analysis in music infringement cases.', ''],
  ['7', 'N. Gasparis', 'Drake or Droid?: A.I.-Generated Music and the Legal Challenges in Safeguarding Artist Rights', 'Hofstra Law Review, 2024', 'Examines legal challenges in safeguarding artist rights.', ''],
  ['8', 'UMG Recordings, Inc. et al. v. Suno, Inc.', 'Complaint, No. 1:24-cv-11611-FDS', 'U.S. District Court, District of Massachusetts, June 24, 2024', 'Primary case study: allegations that copyrighted music was copied and used without authorization.', ''],
  ['9', 'Billboard', 'Suno and Warner Music sign AI licensing deal, settle lawsuit', 'Billboard, November 25, 2025', 'Reports Warner Music Group’s settlement and licensing partnership with Suno.', 'https://billboard.com/pro/suno-warner-music-sign-ai-licensing-deal-settle-lawsuit/'],
  ['10', 'UMG Recordings, Inc. et al. v. Suno, Inc.', 'Complaint, No. 1:26-cv-14275', 'U.S. District Court, District of Massachusetts, September 18, 2026', 'Second suit asserting 60,202 additional sound recordings and targeting Suno’s v6 model.', 'https://www.musicbusinessworldwide.com/files/2026/09/26-cv-14275-Dkt.-1-Complaint.pdf'],
]

const themes = [
  {
    id: 'A',
    title: 'Industry & implementation',
    cites: ['1'],
    verdict: 'Unresolved',
    parts: [
      { label: 'Research', text: 'Campos Valverde and Kaye examined industry conferences, news articles, and public statements to understand how the music industry perceives and implements generative AI.' },
      { label: 'Findings', text: 'They identify three industry perspectives: protectionist (prioritizing copyright protection), liberalizing (prioritizing innovation), and conciliatory (balancing both).' },
      { label: 'Legal implications', text: 'Conflicting industry interests reveal uncertainty about how existing copyright protections apply to AI training and commercialization.' },
      { label: 'What it means for the question', text: 'Current copyright law does not fully resolve the competing interests of AI developers, record labels, and individual musicians, suggesting a need for clearer protections.' },
    ],
  },
  {
    id: 'B',
    title: 'Copyright & fair use',
    cites: ['3', '4'],
    verdict: 'Partial protection',
    parts: [
      { label: 'Research', text: 'Lee and Moshirnia experimentally studied fair use in music copyright disputes, while Beiner examined how courts determine musical infringement.' },
      { label: 'Findings', text: 'Fair use reduced findings of liability in the experiment, while Beiner identified weaknesses in subjective assessments of musical similarity.' },
      { label: 'Legal implications', text: 'Existing copyright standards struggle to address whether AI training constitutes fair use and when AI-generated outputs unlawfully reproduce protected expression.' },
      { label: 'What it means for the question', text: 'Current law provides important protections but leaves uncertainty around AI training and the line between inspiration and infringement.' },
    ],
  },
  {
    id: 'C',
    title: 'Artist rights & ownership',
    cites: ['2', '5', '7'],
    verdict: 'Gap',
    parts: [
      { label: 'Research', text: 'Lim examined the balance between innovation and artists’ rights; Shroff investigated ethical AI training practices; Gasparis analyzed AI-generated music and protections for artist identity.' },
      { label: 'Findings', text: 'Existing copyright law does not comprehensively address training-data transparency, artist consent, compensation, or AI-generated voice imitation.' },
      { label: 'Legal implications', text: 'Musicians may have limited control over how their work feeds AI systems, especially when copyright ownership (for example, a label) differs from the individual artist.' },
      { label: 'What it means for the question', text: 'Copyright protections alone are insufficient to safeguard musicians’ economic interests and artistic identities, indicating a need for additional safeguards.' },
    ],
  },
  {
    id: 'D',
    title: 'Evidence & expert analysis',
    cites: ['4', '6'],
    verdict: 'Hard to enforce',
    parts: [
      { label: 'Research', text: 'Der Manuelian examined the role of expert witnesses in music infringement cases, while Beiner analyzed weaknesses in traditional methods of evaluating musical similarity.' },
      { label: 'Findings', text: 'Musicological expertise helps distinguish protected musical expression from common musical elements, reducing reliance on subjective judgments.' },
      { label: 'Legal implications', text: 'AI adds evidentiary challenges, because identifying copyrighted material inside training datasets may require technical analysis beyond traditional musicology.' },
      { label: 'What it means for the question', text: 'Even where copyright law provides protection, proving infringement involving generative AI can be difficult, limiting musicians’ ability to enforce their rights.' },
    ],
  },
]

export default function Page() {
  const [activeIssue, setActiveIssue] = useState('training')
  const [expandedSource, setExpandedSource] = useState('8')
  const [openThemes, setOpenThemes] = useState<string[]>(['A'])
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const selectedIssue = issues.find((issue) => issue.id === activeIssue) ?? issues[0]
  const filteredSources = useMemo(() => sources.filter((source) => source.join(' ').toLowerCase().includes(query.toLowerCase())), [query])
  const toggleTheme = (themeId: string) => setOpenThemes((current) => current.includes(themeId) ? current.filter((id) => id !== themeId) : [...current, themeId])
  const openSource = (sourceId: string) => {
    setQuery('')
    setExpandedSource(sourceId)
  }
  const cite = (sourceId: string) => <a className="cite-link" href={`#source-${sourceId}`} onClick={() => openSource(sourceId)}>[{sourceId}]</a>

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="The Human Note home"><span className="wordmark-mark"><Music2 size={16} /></span><span>The Human Note</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          <a href="#questions" onClick={() => setMenuOpen(false)}>Why it matters</a>
          <a href="#landscape" onClick={() => setMenuOpen(false)}>Legal landscape</a>
          <a href="#case" onClick={() => setMenuOpen(false)}>Case study</a>
          <a href="#themes" onClick={() => setMenuOpen(false)}>The research</a>
          <a href="#solution" onClick={() => setMenuOpen(false)}>Solution</a>
          <a href="#conclusion" onClick={() => setMenuOpen(false)}>Conclusion</a>
          <a href="#sources" onClick={() => setMenuOpen(false)}>Sources</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> Feature · By Muhammad Tokhi · December 2026</div>
          <h1>Copyright law &amp; protections for musicians <em>in the era of generative AI.</em></h1>
          <p className="hero-dek">A guided reading of the legal uncertainty surrounding training data, ownership, fair use, and the future of creative work.</p>
          <a className="primary-button" href="#questions">Explore the issue <ArrowDown size={16} /></a>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of a human musical note and an algorithmic waveform" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-note"><Music2 size={84} strokeWidth={1.2} /></div><div className="art-wave"><span /><span /><span /><span /><span /><span /><span /></div><span className="art-label label-human">human expression</span><span className="art-label label-system">generative system</span>
        </div>
      </section>

      <section className="question-band" aria-labelledby="research-question">
        <div className="section-kicker">The research question</div>
        <h2 id="research-question">Does current U.S. copyright law offer sufficient protection for musicians and their work in the training and use of generative AI?</h2>
        <div className="question-meta"><a href="#themes">What is established</a><a href="#landscape">What remains unresolved</a><a href="#questions">Why it matters</a></div>
      </section>

      <section className="content-section two-column" id="questions">
        <div className="section-intro"><div className="section-kicker">01 · Start here</div><h2>Why this matters</h2><p>Generative AI is advancing far faster than the legal system can keep up. Training large models on vast amounts of music, once impossible, is now affordable, and apps like Suno let anyone describe a song in plain English and get back a complete, studio-quality track. The question is no longer what happens when we get there. We are already there.</p><p className="muted">Here’s what’s at stake, and what the law hasn’t settled yet.</p></div>
        <div className="matter-grid"><div className="matter-card accent-card"><ShieldCheck size={20} /><h3>Creative ownership</h3><p>Artists’ exclusive ownership of their work is central to preserving the value of human creative labor.</p></div><div className="matter-card"><Scale size={20} /><h3>Legal clarity</h3><p>Existing copyright rules were not written for today’s training practices and generated outputs.</p></div><div className="matter-card"><Music2 size={20} /><h3>Human identity</h3><p>The debate reaches beyond a song: it includes style, voice, authorship, and what it means to be an artist.</p></div><div className="matter-card"><CircleAlert size={20} /><h3>Money</h3><p>How can musicians make a living when their work can be outsourced to a machine?</p></div></div>
      </section>

      <section className="content-section issue-section" id="landscape"><div className="section-kicker">02 · The legal landscape</div><div className="section-heading-row"><div><h2 id="issue-heading">Five questions, no easy answers.</h2><p className="section-subtitle">Select a question to see where the law stands.</p></div><span className="issue-index">{selectedIssue.number} / 05</span></div><div className="issue-explorer"><div className="issue-list" role="tablist" aria-label="Legal questions">{issues.map((issue) => <button key={issue.id} className={activeIssue === issue.id ? 'issue-tab active' : 'issue-tab'} onClick={() => setActiveIssue(issue.id)} role="tab" aria-selected={activeIssue === issue.id}><span>{issue.number}</span><strong>{issue.title}</strong><ArrowUpRight size={16} /></button>)}</div><article className="issue-detail" role="tabpanel"><div className="detail-icon"><Gavel size={24} /></div><div><h3>{selectedIssue.question}</h3><p>{selectedIssue.text}</p><div className="status-note"><span className="status-dot" /> Status: unresolved legal question</div></div></article></div></section>

      <section className="case-section" id="case"><div className="case-top"><div><div className="section-kicker">03 · Primary case study</div><h2>UMG Recordings, Inc.<br /><em>v. Suno, Inc.</em></h2></div><div className="case-stamp"><Gavel size={18} /><span>Complaint<br />June 24, 2024</span></div></div><div className="case-facts"><div className="case-facts-head"><span className="block-label">Case facts</span>{cite('8')}</div><dl className="case-facts-grid"><div><dt>Filed</dt><dd>June 24, 2024</dd></div><div><dt>Status</dt><dd>Ongoing</dd></div><div><dt>Court</dt><dd>U.S. District Court for the District of Massachusetts</dd></div><div><dt>Plaintiffs</dt><dd>Major record labels including Universal Music Group (UMG), Sony Music Entertainment, and Warner Music Group affiliates</dd></div><div><dt>Defendant</dt><dd>Suno, Inc., which develops AI software that generates music from text prompts</dd></div><div><dt>Primary legal issue</dt><dd>Whether training generative AI on copyrighted sound recordings without permission constitutes copyright infringement</dd></div></dl></div><div className="case-body"><div className="case-summary"><p className="lead">A case that makes the central tension tangible: how should existing copyright law apply to a dramatically shifted music industry?</p><p>In June 2024, major record labels, coordinated through the Recording Industry Association of America (RIAA), sued generative AI company Suno, accusing it of copying copyrighted music without authorization to train its models.</p><div className="case-callout"><span>Why it matters</span><strong>The outcome could set the precedent for whether training AI on copyrighted music is legal under fair use, and future cases may look to it for years to come.</strong></div></div><div className="timeline" aria-label="Case study timeline"><div className="timeline-line" /><div className="timeline-item"><span className="timeline-dot active" /><div><small>June 24, 2024</small><p>UMG Recordings, Inc. et al. v. Suno, Inc. complaint filed in the U.S. District Court for the District of Massachusetts. {cite('8')}</p></div></div><div className="timeline-item"><span className="timeline-dot" /><div><small>November 25, 2025</small><p>Warner Music Group settles with Suno and signs a licensing partnership; financial terms were not disclosed. {cite('9')}</p></div></div><div className="timeline-item"><span className="timeline-dot" /><div><small>September 18, 2026</small><p>UMG and Sony file a second suit asserting 60,202 more sound recordings, arguing that Suno&apos;s v6 model, trained partly on user interactions with earlier models, inherits the problems of the original training data. {cite('10')}</p></div></div><div className="timeline-item"><span className="timeline-dot" /><div><small>Open question</small><p>The original case is still ongoing.</p></div></div></div></div><h3 className="block-label case-arguments-label">Key arguments</h3><div className="case-arguments"><article className="argument-card"><h3>The record labels</h3><p>Suno copied copyrighted sound recordings without authorization to train its AI music-generation models, violating the labels&apos; exclusive reproduction rights under the Copyright Act and commercially exploiting artists&apos; work without compensation.</p></article><article className="argument-card"><h3>Suno</h3><p>Suno acknowledges using copyrighted recordings in training but argues this is fair use. Its position is that AI training is transformative, because the model learns musical patterns to generate new works rather than distributing copies of existing recordings.</p></article></div><aside className="fair-use-box" aria-labelledby="fair-use-heading"><h3 id="fair-use-heading" className="block-label">What is fair use?</h3><p>A doctrine in Section 107 of the Copyright Act (17 U.S.C. § 107) that allows use of copyrighted material without permission in certain circumstances. It balances two interests: copyright protection (creators&apos; exclusive rights to reproduce, distribute, and profit from their work) and the public interest (uses such as criticism, commentary, education, research, and some creative expression). Example: a film critic showing short clips of a movie to analyze its cinematography. {cite('3')}</p></aside></section>

      <section className="content-section" id="themes">
        <div className="section-kicker">04 · The conversation</div>
        <h2>What the research says.</h2>
        <p className="section-subtitle">Four themes from the literature, and what each one means for musicians&apos; protection under current law.</p>
        <div className="theme-grid">
          {themes.map((theme) => {
            const isOpen = openThemes.includes(theme.id)
            const buttonId = `theme-button-${theme.id}`
            const panelId = `theme-panel-${theme.id}`
            return (
              <article className={isOpen ? 'theme-card expanded' : 'theme-card'} key={theme.id}>
                <div className="theme-head">
                  <span className="theme-number">{theme.id}</span>
                  <span className="verdict-tag">{theme.verdict}</span>
                </div>
                <h3 className="theme-title">
                  <button id={buttonId} className="theme-trigger" type="button" onClick={() => toggleTheme(theme.id)} aria-expanded={isOpen} aria-controls={panelId}>
                    <span>{theme.title}</span>
                    <ChevronDown className="chevron" size={18} />
                  </button>
                </h3>
                <p className="theme-cites">Sources {theme.cites.map((cite, index) => (<span key={cite}>{index > 0 && ', '}<a href={`#source-${cite}`} onClick={() => openSource(cite)}>[{cite}]</a></span>))}</p>
                <div className="theme-panel" id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                  <dl className="theme-parts">
                    {theme.parts.map((part) => (
                      <div key={part.label}>
                        <dt>{part.label}</dt>
                        <dd>{part.text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            )
          })}
        </div>
        <div className="answer-callout">
          <h3 className="answer-label" id="the-answer">The answer</h3>
          <p className="answer-text">Current U.S. copyright law provides a foundational level of protection for musicians, but unresolved questions about AI training, fair use, artist consent, and enforcement mean existing protections are not yet sufficient to address generative AI comprehensively.</p>
        </div>
      </section>

      <section className="content-section solution-section" id="solution">
        <div className="section-kicker">05 · Proposed solution</div>
        <h2>A human-centered path forward.</h2>
        <p className="section-lead">Shroff <a href="#source-5" onClick={() => openSource('5')}>[5]</a> examines musicians&apos; perspectives on generative AI and finds that artists&apos; voices are often excluded from discussions about AI development and copyright regulation. The proposal is a human-centered framework in which AI development prioritizes artist participation, transparency, and creative rights rather than technological and commercial interests alone.</p>
        <div className="pillar-grid">
          <article className="pillar-card"><Users size={20} /><h3>Stakeholder collaboration</h3><p>Greater communication among musicians, AI developers, record labels, and policymakers, so artists&apos; interests shape how the technology is built.</p></article>
          <article className="pillar-card"><Eye size={20} /><h3>Transparency &amp; artist control</h3><p>Disclosure of the datasets used to train AI models, and mechanisms that let musicians opt out of having their copyrighted works used for training.</p></article>
          <article className="pillar-card"><Scale size={20} /><h3>Fair application of fair use</h3><p>Applying copyright&apos;s fair use doctrine in a way that balances technological innovation with protections for human creators.</p></article>
        </div>
      </section>

      <section className="content-section conclusion-section" id="conclusion">
        <div className="section-kicker">06 · Conclusion</div>
        <h2>What musicians should take away.</h2>
        <div className="conclusion-grid">
          <div>
            <h3 className="block-label">Key takeaways</h3>
            <ul className="takeaway-list">
              <li>A human-centered approach to music generative AI must be enforced.</li>
              <li>Companies should be held accountable.</li>
              <li>Musicians should be included in the conversation.</li>
              <li>Improving the human experience should be the guiding principle of AI development.</li>
            </ul>
          </div>
          <figure className="author-note">
            <figcaption className="block-label">Author&apos;s note</figcaption>
            <blockquote>
              <p>Musicians should be informed about the state of technology and the state of the law that directly pertains to them. There should be more resources available to help them stay informed, and more ways for the conversation to extend beyond conglomerates in court. Above all, music must continue to be revolutionary regardless of financial incentive.</p>
            </blockquote>
            <p className="author-signature">— Muhammad Tokhi</p>
          </figure>
        </div>
        <div className="status-panel">
          <div className="status-copy">
            <h3 className="block-label">Where things stand now</h3>
            <p>UMG and Sony have filed a second lawsuit against Suno. Filed September 18, it alleges infringement involving approximately 60,202 additional sound recordings, and raises the question of whether later models trained on AI-generated audio from earlier models can inherit the legal problems of the original training data. {cite('10')}</p>
          </div>
          <a className="text-link" href="#case">Read the case study <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="content-section sources-section" id="sources"><div className="section-heading-row"><div><div className="section-kicker">07 · Works cited</div><h2>Read the source trail.</h2><p className="section-subtitle">Ten sources anchor this piece. Search or expand one to see its role.</p></div><div className="search-box"><Search size={16} /><input aria-label="Search sources" placeholder="Search sources" value={query} onChange={(e) => setQuery(e.target.value)} /></div></div><div className="source-list">{filteredSources.map((source) => <div className={expandedSource === source[0] ? 'source-row expanded' : 'source-row'} id={`source-${source[0]}`} key={source[0]}><button className="source-trigger" onClick={() => setExpandedSource(expandedSource === source[0] ? '' : source[0])} aria-expanded={expandedSource === source[0]}><span className="source-number">{source[0]}</span><span className="source-main"><strong>{source[1]}</strong><span>{source[2]}</span></span><span className="source-year">{source[3]}</span><ChevronDown className="chevron" size={18} /></button>{expandedSource === source[0] && <div className="source-detail"><p>{source[4]}</p>{source[5] && <a href={source[5]} target="_blank" rel="noreferrer">Open source <ArrowUpRight size={14} /></a>}</div>}</div>)}</div></section>

      <footer className="footer"><div className="wordmark"><span className="wordmark-mark"><Music2 size={16} /></span><span>The Human Note</span></div><p>An interactive reading of <em>Copyright Law and Protections for Musicians in the Era of Generative AI</em>.</p><span className="footer-note">By Muhammad Tokhi · CMPE 294, SJSU · December 2026</span></footer>
    </main>
  )
}
