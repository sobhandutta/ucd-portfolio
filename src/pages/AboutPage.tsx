import { useNavigate } from 'react-router-dom'
import { useAiPanel } from '../context/AiPanelContext'

const SparkleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 1.5C8 1.5 9.2 4.5 11.5 4.5C11.5 4.5 8.5 5.7 8.5 8C8.5 8 7.3 5 5 5C5 5 8 3.8 8 1.5Z" fill="white"/>
    <path d="M12.5 8.5C12.5 8.5 13.3 10.3 14.5 10.5C14.5 10.5 12.7 11.3 12.5 12.5C12.5 12.5 11.7 10.7 10.5 10.5C10.5 10.5 12.3 9.7 12.5 8.5Z" fill="white"/>
    <path d="M5 10C5 10 5.8 11.8 7 12C7 12 5.2 12.8 5 14C5 14 4.2 12.2 3 12C3 12 4.8 11.2 5 10Z" fill="white" opacity="0.7"/>
  </svg>
)

export default function AboutPage() {
  const { open } = useAiPanel()
  const navigate = useNavigate()

  return (
    <div className="about-page-inner">
      <div className="about-grid">
        <div className="about-left">
          <p className="about-headline">Product Direction<br />+ Design +<br />Engineering</p>
          <p className="about-tagline">What I do</p>
          <p className="about-what">Design that can't be built isn't design. I've spent two decades on both sides of that line.</p>
          <button className="ask-btn" onClick={open}>
            <SparkleIcon />
            Ask anything about me
          </button>
          <hr className="about-divider" />
          <div className="about-social">
            <a href="https://www.behance.net/sobhandutta" target="_blank" rel="noreferrer">Behance ↗</a>
            <a href="https://www.linkedin.com/in/sobhandutta/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/sobhandutta" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="mailto:sobhandutta@gmail.com">sobhandutta@gmail.com</a>
          </div>
        </div>
        <div className="about-right">
          <p className="about-eyebrow">UX &amp; Engineering Director &nbsp;·&nbsp; 5G / Zero Trust / AI &nbsp;·&nbsp; 20+ Years</p>
          <h1 className="about-hero-headline">Hi! I'm Sobhan, a UX and engineering leader building from both sides of the handoff.</h1>

          <p className="about-body">I came up through visual arts, moved into UI engineering, and have spent two decades closing the gap between the two. As the <strong>founding UX and engineering hire at Ataya</strong>, I built the design and frontend function from zero, delivering the <strong>MVP in under four months</strong> and shipping a design system that <strong>cut development cycles by 40%.</strong></p>

          <p className="about-body">Before Ataya, I led UX and UI engineering at Elisity, where our team's work on a <strong>cloud-native Zero Trust platform</strong> contributed to a <strong>$26M funding round.</strong> And before that, <strong>14 years at Nuance</strong> (through its acquisition by Microsoft), shipping enterprise analytics and data visualization tools used by <strong>Fortune 500 companies</strong> and global telecom providers. My role has never been to design in isolation. It's to bring user insight into the room before the roadmap is written, and stay close enough to engineering that nothing gets lost in translation.</p>

          <div className="about-pillar">
            <p className="about-pillar-label">How I build teams</p>
            <p className="about-pillar-slogan">Give the team the problem, not the answer.</p>
            <p className="about-pillar-text">I lead by giving my team real ownership. Not tasks, but problems. I set the strategic direction, then get out of the way until they need me. I've built and managed <strong>globally distributed design and engineering teams across four time zones</strong>, with a consistent focus on cross-functional alignment: design, product, and engineering working from the same goals, not parallel roadmaps. My measure of a well-led team is one that can ship without me in the room.</p>
            <button className="about-pillar-link" onClick={() => navigate('/about/leadership-style')}>My leadership style →</button>
          </div>

          <div className="about-pillar">
            <p className="about-pillar-label">How I approach design</p>
            <p className="about-pillar-slogan">Bring the problem to the roadmap. Not just the solution.</p>
            <p className="about-pillar-text">I run research before pitching features, not after. That means I often bring the problem to the roadmap, not just the solution someone else scoped. I work hands-on through the full process: <strong>generative research, systems design, prototyping, and validation.</strong> The case studies on this site trace that process from brief through launch.</p>
            <button className="about-pillar-link" onClick={() => navigate('/')}>See case studies →</button>
          </div>

          <div className="about-pillar">
            <p className="about-pillar-label">How I bridge design and code</p>
            <p className="about-pillar-slogan">I prototype in code when Figma isn't fast enough.</p>
            <p className="about-pillar-text">My engineering background isn't a footnote. It changes how I design. I sit in engineering standups and have shipped <strong>UI architecture spanning cloud and on-premise deployments.</strong> At Ataya, integrating AI-assisted tools into our workflow <strong>cut development turnaround by 5×.</strong> That dual lens of craft and code is what I bring to every product I lead.</p>
          </div>

        </div>
      </div>
    </div>
  )
}
