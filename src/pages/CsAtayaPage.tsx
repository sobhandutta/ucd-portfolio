import { useEffect } from 'react'

const base = import.meta.env.BASE_URL
import { useNavigate } from 'react-router-dom'
import { useLightbox } from '../context/LightboxContext'

function useParallax() {
  useEffect(() => {
    function update() {
      document.querySelectorAll<HTMLElement>('.cs-hero-wrap').forEach(wrap => {
        const img = wrap.querySelector<HTMLElement>('.cs-hero')
        if (!img) return
        const rect = wrap.getBoundingClientRect()
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * 0.18
        img.style.transform = `translateY(${offset}px)`
      })
      document.querySelectorAll<HTMLElement>('.cs-hero-foot-wrap').forEach(wrap => {
        const img = wrap.querySelector<HTMLElement>('.cs-hero-foot')
        if (!img) return
        const rect = wrap.getBoundingClientRect()
        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)))
        img.style.transform = `scale(${1 + progress * 0.14})`
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    requestAnimationFrame(update)
    return () => window.removeEventListener('scroll', update)
  }, [])
}

export default function CsAtayaPage() {
  const navigate = useNavigate()
  const { open: openLightbox } = useLightbox()
  useParallax()

  function lb(e: React.MouseEvent<HTMLImageElement>) {
    openLightbox((e.target as HTMLImageElement).src, (e.target as HTMLImageElement).alt)
  }

  return (
    <div className="cs-page-full">

      <div className="cs-back">
        <button onClick={() => navigate('/')} className="back-btn">← Case Studies</button>
      </div>

      {/* <div className="cs-hero-wrap">
        <img src={`${base}images/universal_connectivity_platform/banner.png`} alt="Universal Connectivity Platform" className="cs-hero" />
      </div> */}

      <div className="cs-container">

        {/* ── INTRO ── */}
        <div className="cs-intro">
          <div>
            <p className="cs-label">Case Study</p>
            <h1 className="cs-title">Universal Connectivity Platform</h1>
            <div className="cs-meta">
              <div className="cs-meta-row"><span className="cs-meta-key">Company</span><span className="cs-meta-val">Ataya</span></div>
              <div className="cs-meta-row"><span className="cs-meta-key">Role</span><span className="cs-meta-val">Director of UX Design &amp; UI Architecture</span></div>
              <div className="cs-meta-row"><span className="cs-meta-key">Year</span><span className="cs-meta-val">2022 – Present</span></div>
              <div className="cs-meta-row"><span className="cs-meta-key">Scope</span><span className="cs-meta-val">0→1 product design, design system, user research, cloud &amp; on-premise</span></div>
            </div>
            <div style={{ marginTop: '28px' }}>
              <span className="cs-tag">Private 5G</span>
              <span className="cs-tag">Enterprise UX</span>
              <span className="cs-tag">Zero Trust</span>
              <span className="cs-tag">Design System</span>
              <span className="cs-tag">Cloud-First</span>
            </div>
            <div style={{ marginTop: '28px' }}>
              <img src={`${base}images/universal_connectivity_platform/ataya_logo.png`} alt="Ataya logo" style={{ height: '58px', width: 'auto', opacity: 0.75 }} />
            </div>
          </div>
          <div>
            <p className="cs-lead">I joined Ataya in early 2022 as the first US employee, with a mandate to deliver a complete product within three months from infrastructure that had no UX layer at all.</p>
            <p className="cs-body">The company had acquired a proven 5G infrastructure from ITRI, but there was no product experience to show customers. I assembled and led a cross-functional team, worked directly with the CEO and VP of Product to define vision and architecture, and coordinated on-site and offshore teams through a rapid sprint cycle to hit the deadline. Along the way I also designed the company's logo.</p>
            <p className="cs-body">Two years later, Ataya's Universal Connectivity Platform supports 5G, Wi-Fi, wired, LoRa, and OT device types in a single unified dashboard, trusted by customers including Qucell, ADLINK, Marubun, Quanta Computer, Accuver Group, and Opticoms.</p>
            <p className="cs-body">We shipped the first release with an assumption we hadn't yet tested: that anyone deploying private 5G would have deep familiarity with 5G core architecture: AMF, SMF, UPF, and the functions in between. We were about to find out how wrong that was.</p>
          </div>
        </div>

        {/* ── TIMELINE ── */}
        <div className="cs-section">
          <p className="cs-section-label">Timeline</p>
          <h2 className="cs-section-title">From zero to enterprise, in phases</h2>
          <div className="cs-timeline">
            <div className="cs-timeline-item">
              <div className="cs-timeline-date">Early 2022</div>
              <div>
                <p className="cs-timeline-head">The first 90 days</p>
                <p className="cs-body">I hired developers, created product requirements, and designed the full UX flow for the on-premise release. Working in close collaboration with engineering and stakeholders, we shipped the first version of the platform in under three months: a fully functional on-premise product that could be demonstrated to enterprise customers.</p>
                <img src={`${base}images/universal_connectivity_platform/onboarding_flow.png`} alt="Onboarding flow" className="cs-img-full" onClick={lb} />
                <p className="cs-img-caption">Onboarding flow, designed to get network operators from zero to active in minutes</p>
              </div>
            </div>
            <div className="cs-timeline-item">
              <div className="cs-timeline-date">Mid 2022</div>
              <div>
                <p className="cs-timeline-head">Go cloud</p>
                <p className="cs-body">Following the successful on-premise launch, we moved to the next phase: migrating the management and control planes to the cloud while keeping the data planes and radios on-premise. This introduced a genuinely hard UX challenge: how do you visualise and configure a hybrid system where the control happens in the cloud but the action happens on the ground?</p>
                <p className="cs-body">We solved it with token-based (OTP) authentication to enable secure data transfer between environments, and designed a cloud portal that gave operators full visibility into on-premise operations, making the complexity invisible to the user.</p>
              </div>
            </div>
            <div className="cs-timeline-item">
              <div className="cs-timeline-date">Late 2022</div>
              <div>
                <p className="cs-timeline-head">Understand the user</p>
                <p className="cs-body">With two releases shipped, the focus shifted to the harder question: were we building for the right user, in the right way? We ran a structured research programme to find out, and the findings drove a significant redesign of the core flows.</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── RESEARCH ── */}
        <div className="cs-section">
          <p className="cs-section-label">Research</p>
          <h2 className="cs-section-title">Challenging the assumption that telecom tools have to be complex</h2>
          <p className="cs-body">We shipped two releases before running structured user research. That sequencing gave us real product to test against, but it also meant we had assumptions baked into shipped code. The research was as much about surfacing what we had gotten wrong as validating what we had gotten right.</p>
          <p className="cs-body">As we learned 5G ourselves, we mirrored the architecture in the interface. The mental model user was someone who understood network functions the way the engineering team did, someone who would want direct control over each layer. "Simple" meant presenting the right configuration controls, not abstracting the complexity away.</p>
          <div className="cs-two-col">
            <div>
              <p className="cs-body">We tested the v0.5 release with the full range of anticipated users: network engineers managing existing carrier infrastructure, operations managers responsible for uptime, and C-suite evaluators making the buying decision. The signal from all three was consistent: ease of installation and speed to first service mattered far more than depth of configuration control. Customers wanted the system ready to serve, not a workbench they had to configure from the ground up.</p>
              <p className="cs-body">The finding that changed the direction was straightforward: none of our customers had meaningful 5G experience. They weren't choosing to ignore the AMF or SMF configuration panels. They genuinely didn't know what they were, and didn't need to. The technical baseline we had designed against didn't exist in the market we were actually serving.</p>
            </div>
            <div>
              <img src={`${base}images/universal_connectivity_platform/persona_view.png`} alt="User personas" className="cs-img" onClick={lb} />
              <p className="cs-img-caption">Research-derived personas, from network engineers to operations managers and C-suite</p>
            </div>
          </div>
          <p className="cs-body">We had been designing for network engineers and technical buyers. Research showed us the real daily user: systems integrators from MSP partners, engineers with solid networking skills who had never deployed 5G before and weren't going to develop deep expertise for this engagement. For them, simplicity wasn't about cleaner configuration screens. It was about remote access, reliable monitoring, and a system that could be stood up at a customer site and handed over without a week of training.</p>
        </div>

        {/* ── THE GRAVEYARD ── */}
        <div className="cs-section">
          <p className="cs-section-label">The Graveyard</p>
          <h2 className="cs-section-title">What the research changed — and what we rebuilt</h2>
          <p className="cs-body">The Late 2022 research drove a significant redesign of the core flows. Here is what we killed and why.</p>

          <p className="cs-body">The onboarding flow shown earlier is the post-research version. The original asked on-site installers to work through a branching sequence: "Install Kubernetes Leader and connect Management Portal, Install Kubernetes Follower," then prompted for Kubernetes Management NIC, Kubernetes Management IP, Kubernetes Management Gateway, and Management Master Information. In user testing, MSP installers stalled at the first screen. These weren't obscure edge cases. They were the entry point.</p>
          <img src={`${base}images/universal_connectivity_platform/early_onboarding.png`} alt="Original onboarding — Kubernetes installation steps before simplification" className="cs-img-full" onClick={lb} />
          <p className="cs-body">We went through several iterations: first replacing technical terms with plain language, then eventually eliminating the on-premise installation sequence entirely with the cloud version. Operators subscribe, the 5G core is live on the cloud, and no one has to configure a Kubernetes node on first run.</p>

          <p className="cs-body" style={{ marginTop: '32px' }}>The original dashboard was designed around 5G architecture. Every network function (AMF, SMF, UPF, UDM, PCF) had its own section with corresponding configuration controls. It was comprehensive in a way that made sense if you had spent months learning how a 5G core worked. Put in front of an MSP installer seeing a private 5G system for the first time, it was overwhelming.</p>
          <p className="cs-body">We stripped the surface back to what operators actually needed to know: how many gNB are connected, whether 5G service is healthy, current traffic levels, and proactive alerts if something needs attention. Advanced configuration still exists, but it's no longer the first thing you see.</p>

          <p className="cs-body" style={{ marginTop: '32px' }}>The redesign was guided by a new rule: given an IP range, the system should determine the rest. Configuration that applied globally needed to be set once, not re-entered in every flow. Anything a user would never change from the default was hidden by default. The result was a configuration surface that felt approachable, not because we dumbed it down but because we got precise about what control actually meant to the people using it.</p>
        </div>

        {/* ── CORE FEATURE ── */}
        <div className="cs-section">
          <p className="cs-section-label">Core Feature</p>
          <h2 className="cs-section-title">One dashboard to rule them all</h2>
          <div className="cs-two-col">
            <div>
              <p className="cs-body">The central design principle of the Universal Core is radical consolidation. Before Ataya, enterprise networks required a separate dashboard for every access type. As we added Wi-Fi and LAN to the platform's 5G base, the same problem appeared each time: a new module, a new interface pattern, MSP engineers switching context to do the same job across different layers. That's where things got missed. Research made a unified view non-negotiable.</p>
              <p className="cs-body">Ataya Harmony surfaces 5G, Wi-Fi, wired, LoRa, and OT devices (including industrial Modbus and Profinet through gateways) in a single view, with one consistent interaction model across all access types.</p>
              <div className="cs-quote">"Eliminate the dashboard sprawl. If operators have to switch tools, we haven't finished the job."</div>
            </div>
            <div>
              <img src={`${base}images/universal_connectivity_platform/analytics_view.png`} alt="Analytics dashboard" className="cs-img" onClick={lb} />
              <p className="cs-img-caption">Unified analytics: all access technologies, one view</p>
            </div>
          </div>
          <img src={`${base}images/universal_connectivity_platform/network_view.png`} alt="Network topology view" className="cs-img-full" onClick={lb} />
          <p className="cs-img-caption">Network topology view, real-time status across the entire multi-access estate</p>
        </div>

        {/* ── SECURITY ── */}
        <div className="cs-section">
          <p className="cs-section-label">Security</p>
          <h2 className="cs-section-title">Zero Trust across every access type</h2>
          <div className="cs-two-col">
            <div>
              <img src={`${base}images/universal_connectivity_platform/policy_view.png`} alt="Policy dashboard" className="cs-img" onClick={lb} />
              <p className="cs-img-caption">Unified policy dashboard: Zero Trust enforcement across 5G, Wi-Fi, and beyond</p>
            </div>
            <div>
              <p className="cs-body">Most security products bolt Zero Trust onto Wi-Fi and call it done. Ataya extends it consistently across every access type (5G, Wi-Fi, wired, LoRa) through a single unified policy dashboard that operators can actually understand and maintain.</p>
              <p className="cs-body">Designing the policy interface was one of the highest-stakes UX challenges on the project. A misconfigured policy can take down network access for an entire site. The interface needed to be powerful enough for security architects and safe enough for operations staff, with clear affordances that make dangerous actions feel appropriately weighty.</p>
              <p className="cs-body">The Zero Trust architecture came from prior expertise (specifically from building the Elisity security product), not from user discovery. It was a strategic bet that enterprise buyers would need consistent security enforcement across all access types. What research did surface was a different gap: operators had the policy controls but not the visibility to know whether those policies were actually working. The 360-degree visibility layer (what's connected, what's at risk, whether enforcement is firing correctly) is the work that continues now.</p>
            </div>
          </div>
        </div>

        {/* ── INFRASTRUCTURE ── */}
        <div className="cs-section">
          <p className="cs-section-label">Infrastructure</p>
          <h2 className="cs-section-title">Cloud-native, identity-driven microsegmentation</h2>
          <p className="cs-body">Ataya's cloud-first architecture gives CISOs and security teams a modern microsegmentation solution without the traditional overhead of hardware deployment. Context-aware, identity-driven policies govern users, devices, and applications across the entire network, including the hybrid on-premise/cloud boundary that most enterprise networks struggle with.</p>
          <img src={`${base}images/universal_connectivity_platform/product_pages_view.png`} alt="Product pages" className="cs-img-full" onClick={lb} />
          <p className="cs-img-caption">Product portal views, cloud management plane across on-premise radios and edge devices</p>
        </div>

        {/* ── FOUNDATION ── */}
        <div className="cs-section">
          <p className="cs-section-label">Foundation</p>
          <h2 className="cs-section-title">A design system built for scale</h2>
          <p className="cs-body">The first version of the product was built ad hoc: each part of the team made independent design decisions, resulting in visual inconsistencies and unpredictable component behaviour across screens. To fix this and accelerate development, I built a comprehensive design system and shared UI library from the ground up.</p>
          <p className="cs-body">The problem became visible when customers used both the network management and security applications side by side. The same button appeared in three different weights. Data tables used different row heights. Forms asked for the same information in different sequences. When a customer in a product demo pointed at two screens and asked why they felt like different products, they were right. The design system came from that moment. It wasn't a technical improvement; it was a credibility problem that was costing us in the room.</p>
          <p className="cs-body">We unified typography around Roboto and built a comprehensive style guide covering every component state, spanning the product, marketing site, and business materials.</p>
          <div className="cs-img-grid">
            <div>
              <img src={`${base}images/universal_connectivity_platform/design_system_view.png`} alt="Design system" className="cs-img" onClick={lb} />
              <p className="cs-img-caption">Design system: components, tokens, and interaction states</p>
            </div>
            <div>
              <img src={`${base}images/universal_connectivity_platform/design_system_assets.png`} alt="Design assets" className="cs-img" onClick={lb} />
              <p className="cs-img-caption">Shared asset library: icons, illustrations, and brand elements</p>
            </div>
          </div>
        </div>

        {/* ── OUTCOME ── */}
        <div className="cs-section">
          <p className="cs-section-label">Outcome</p>
          <h2 className="cs-section-title">What the redesign actually changed</h2>
          <p className="cs-body">Customers became genuine partners in the iteration, reviewing releases, flagging regressions, and shaping the roadmap in ways that made the product sharper with every cycle. When NTT evaluated Ataya Harmony against several established competitors, their feedback was direct:</p>
          <div className="cs-quote">"Ataya Harmony exceeded expectations across every dimension — price, service reliability, and overall user experience."</div>
          <p className="cs-body">The product won that evaluation. In 2024, Ataya was recognised as a Gartner Cool Vendor: external validation that radical simplicity for a technically complex domain was commercially credible.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', background: '#f4f7fb', border: '1px solid #d0dde8', borderRadius: '6px', padding: '24px 32px', margin: '20px 0' }}>
            <div style={{ background: '#0a2547', borderRadius: '4px', padding: '18px 16px', minWidth: '128px', textAlign: 'center' as const, flexShrink: 0 }}>
              <div style={{ color: '#ffffff', fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '14px', fontWeight: 700, letterSpacing: '0.01em', marginBottom: '7px' }}>Gartner.</div>
              <div style={{ color: '#ffffff', fontFamily: "'Inter', sans-serif", fontSize: '19px', fontWeight: 800, lineHeight: 1.05, letterSpacing: '0.06em', textTransform: 'uppercase' as const }}>COOL<br />VENDOR</div>
              <div style={{ color: '#4dd0e1', fontFamily: "'Inter', sans-serif", fontSize: '21px', fontWeight: 700, marginTop: '5px' }}>2024</div>
              <div style={{ color: '#7a9ab8', fontFamily: "'Inter', sans-serif", fontSize: '9px', marginTop: '3px' }}>™</div>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: '16px', color: '#0a2547', lineHeight: 1.45, margin: 0 }}>
              Ataya Named a Cool Vendor in the<br />
              Gartner<sup>®</sup> Cool Vendors™ in Private 5G 2024
            </p>
          </div>

          <p className="cs-body">The onboarding north star was zero-touch deployment. Research confirmed it wasn't aspirational: it was what MSP partners needed to deploy at scale across customer sites. The redesign reduced the configuration surface to the minimum viable questions, with the system provisioning everything it could determine automatically. Proactive hardware compatibility checks replaced the silent failures that had previously required vendor calls. The cloud version completed the journey: the entire on-premise installation sequence was eliminated.</p>

          <p className="cs-body">The shift from network engineer to MSP systems integrator as the primary user proved right in practice. The platform's growth in the MSP channel confirmed the research direction: partners deploying for multiple customers needed remote management, flexible branding, and easy integration with their existing tooling, not deeper 5G configurability. The product's positioning shifted to match.</p>
        </div>

        {/* ── REFLECTION ── */}
        <div className="cs-section">
          <p className="cs-section-label">Reflection</p>
          <h2 className="cs-section-title">Looking forward</h2>
          <div className="cs-closing">
            <div>
              <div className="cs-stats-row">
                <div className="cs-closing-stat"><div className="cs-closing-num">3</div><div className="cs-closing-desc">months to first release</div></div>
                <div className="cs-closing-stat"><div className="cs-closing-num">5+</div><div className="cs-closing-desc">access types unified</div></div>
                <div className="cs-closing-stat"><div className="cs-closing-num">7+</div><div className="cs-closing-desc">enterprise clients</div></div>
              </div>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', color: 'var(--gray)', lineHeight: 1.7, marginTop: '8px' }}>
                Clients include Qucell · Opticoms · ADLINK · Marubun · Accuver Group · Quanta Computer
              </p>
            </div>
            <div>
              <p className="cs-body">Witnessing Ataya grow from a small team with a 5G infrastructure asset to a company trusted by enterprise clients across Asia and beyond has been one of the most rewarding experiences of my career.</p>
              <p className="cs-body">The SIM management feature for MSP Admin showed a better design sequence. Before a single screen was designed, I interviewed NTT systems integrators directly, mapped their existing workflow, understood what they were doing in other products, and built quick prototypes to validate before anything was implemented. That sequence (user context first, prototype second, build third) produced a tighter result in less time. On the next 0→1, that process would start at the feature level from day one, not wait for a dedicated research programme.</p>
              <p className="cs-body">The initial research captured what network engineers needed. What the market ultimately confirmed was a broader truth: as Ataya's customer base matured toward MSP partnerships and vendor integrations, every priority that research had surfaced (simplicity, remote operability, white-label flexibility, easy integration) was exactly what closed deals. The research didn't just improve the product. It pointed at the right market.</p>
            </div>
          </div>
        </div>

      </div>

      <div className="cs-hero-foot-wrap">
        <img src={`${base}images/universal_connectivity_platform/ataya_on_monitor.png`} alt="Universal Connectivity Platform" className="cs-hero-foot" />
      </div>

      <div className="cs-back" style={{ paddingTop: '48px', paddingBottom: '80px', borderTop: '1px solid var(--light)', marginTop: '72px' }}>
        <button onClick={() => navigate('/')} className="back-btn">← Back to Case Studies</button>
      </div>

    </div>
  )
}
