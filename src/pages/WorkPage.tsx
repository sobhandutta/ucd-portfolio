import { useNavigate } from 'react-router-dom'

export default function WorkPage() {
  const navigate = useNavigate()

  return (
    <div className="work-page-inner">
      <div className="ai-index-header">
        <p className="ai-eyebrow">Case Studies</p>
        <h1 className="ai-index-title">Design at the intersection<br />of research, systems &amp; craft</h1>
        <p className="ai-index-intro">A selection of end-to-end product design work, from zero-trust security platforms to AI-native 5G network management. Each project spans research, strategy, and shipped product.</p>
      </div>
      <ul className="work-list">

        <li className="work-item" onClick={() => navigate('/work/ai-first')}>
          <p className="work-meta">2025 · Ataya · Director of UX Design and UI Architecture</p>
          <h2 className="work-title">Accelerating to AI-First UX</h2>
          <p className="work-desc">In 6G, AI moves from supporting the network to being built into its core design. AI is embedded directly into how the network controls, manages, and processes data — and UX has to keep up.</p>
          <span className="work-card-link">Read case study →</span>
        </li>

        <li className="work-item" onClick={() => navigate('/work/ataya')}>
          <p className="work-meta">2022 · Ataya · Director of UX Design and UI Architecture</p>
          <h2 className="work-title">Universal Connectivity Platform</h2>
          <p className="work-desc">Founding UX and engineering hire. Built the design function from zero, shipped the MVP in under four months, and defined the UX architecture for a unified private 5G and Wi-Fi platform.</p>
          <span className="work-card-link">Read case study →</span>
        </li>

        <li className="work-item" onClick={() => navigate('/work/zerotrust')}>
          <p className="work-meta">2020 · Elisity · Head of UX Design &amp; UI Architect</p>
          <h2 className="work-title">Zero Trust Network Security</h2>
          <p className="work-desc">Led UX and UI engineering for a cloud-native Zero Trust platform. Embedded end-to-end research and design operations, improving task success rates by 30% and contributing to a $26M funding round.</p>
          <span className="work-card-link">Read case study →</span>
        </li>

      </ul>
    </div>
  )
}
