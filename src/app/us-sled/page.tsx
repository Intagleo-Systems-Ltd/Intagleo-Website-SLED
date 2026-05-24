import "./us-sled.css";
import { NavBar } from "./NavBar";
import { BrandLockup } from "./BrandLockup";

export default function UsSledPage() {
  return (
    <div className="sled-root">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* UTILITY BAR */}
      <div className="utility">
        <div className="wrap">
          <div className="group">
            <span className="pill">
              <span className="dot" aria-hidden="true" />
              U.S. Public Sector Practice
            </span>
            <span className="sep" />
            <a href="/">← Intagleo.com</a>
          </div>
          <div className="group">
            <span>San Jose, California</span>
            <span className="sep" />
            <a href="tel:+14085550100">+1 (408) 555&#8209;0100</a>
            <span className="sep" />
            <a href="mailto:sled@intagleo.com">sled@intagleo.com</a>
          </div>
        </div>
      </div>

      {/* NAV */}
      <NavBar />

      {/* HERO */}
      <section className="hero" id="main-content">
        <div className="wrap">
          <div>
            <span className="eyebrow">U.S. State, Local &amp; Education</span>
            <h1>
              Engineering partner for the U.S.{" "}
              <span className="accent">public&nbsp;sector.</span>
            </h1>
            <p className="lede">
              Intagleo Systems is a 22&#8209;year software engineering firm with a U.S.
              office in San Jose. We modernize legacy systems, migrate state agencies to
              the cloud, and rebuild citizen&#8209;facing services for state, local, and
              education buyers.
            </p>
            <div className="actions">
              <a href="#contact" className="btn btn-primary">
                Schedule a Briefing <span className="arr">→</span>
              </a>
              <a href="#" className="btn btn-ghost">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
                </svg>
                Capability Statement (PDF)
              </a>
            </div>

          </div>

          {/* Hero visual: live coverage map */}
          <aside className="hero-visual" aria-label="U.S. engagement coverage">
            <div className="head">
              <span>Engagement Coverage · CONUS</span>
              <span className="live">
                <span className="dot" aria-hidden="true" />
                Live
              </span>
            </div>

            <svg
              className="map"
              viewBox="0 0 480 290"
              role="img"
              aria-label="U.S. engagement coverage map. Red dots mark 6 active engagements; blue dots mark 5 pursuits. San Jose, California is the U.S. headquarters."
            >
              <defs>
                <radialGradient id="aGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F87171" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#F87171" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="bGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="hqGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>
                <filter id="engGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="1.8" result="blur" />
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>

              {/* Continental US simplified outline */}
              <path
                d="M 52 88 L 440 82 C 445 82 450 88 447 95 L 438 110 L 432 118 L 428 132 L 428 148 L 424 162 L 418 172 L 408 186 L 395 196 L 390 202 L 385 218 L 375 244 L 366 232 L 358 220 L 345 212 L 322 206 L 295 200 L 272 204 L 260 198 L 248 208 L 232 226 L 215 242 L 196 232 L 175 210 L 155 198 L 135 188 L 112 182 L 88 170 L 65 162 L 50 148 L 46 126 L 48 106 L 50 90 Z"
                fill="rgba(255,255,255,0.04)"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />

              {/* CONUS dot field */}
              <g fill="rgba(255,255,255,0.18)">
                <circle cx="80" cy="80" r="1.5"/><circle cx="100" cy="80" r="1.5"/><circle cx="120" cy="80" r="1.5"/><circle cx="140" cy="80" r="1.5"/><circle cx="160" cy="80" r="1.5"/><circle cx="180" cy="80" r="1.5"/><circle cx="200" cy="80" r="1.5"/><circle cx="220" cy="80" r="1.5"/><circle cx="240" cy="80" r="1.5"/><circle cx="260" cy="80" r="1.5"/><circle cx="280" cy="80" r="1.5"/><circle cx="300" cy="80" r="1.5"/><circle cx="320" cy="80" r="1.5"/><circle cx="340" cy="80" r="1.5"/><circle cx="360" cy="80" r="1.5"/><circle cx="380" cy="80" r="1.5"/><circle cx="400" cy="80" r="1.5"/>
                <circle cx="65" cy="100" r="1.5"/><circle cx="85" cy="100" r="1.5"/><circle cx="105" cy="100" r="1.5"/><circle cx="125" cy="100" r="1.5"/><circle cx="145" cy="100" r="1.5"/><circle cx="165" cy="100" r="1.5"/><circle cx="185" cy="100" r="1.5"/><circle cx="205" cy="100" r="1.5"/><circle cx="225" cy="100" r="1.5"/><circle cx="245" cy="100" r="1.5"/><circle cx="265" cy="100" r="1.5"/><circle cx="285" cy="100" r="1.5"/><circle cx="305" cy="100" r="1.5"/><circle cx="325" cy="100" r="1.5"/><circle cx="345" cy="100" r="1.5"/><circle cx="365" cy="100" r="1.5"/><circle cx="385" cy="100" r="1.5"/><circle cx="405" cy="100" r="1.5"/>
                <circle cx="60" cy="120" r="1.5"/><circle cx="80" cy="120" r="1.5"/><circle cx="100" cy="120" r="1.5"/><circle cx="120" cy="120" r="1.5"/><circle cx="140" cy="120" r="1.5"/><circle cx="160" cy="120" r="1.5"/><circle cx="180" cy="120" r="1.5"/><circle cx="200" cy="120" r="1.5"/><circle cx="220" cy="120" r="1.5"/><circle cx="240" cy="120" r="1.5"/><circle cx="260" cy="120" r="1.5"/><circle cx="280" cy="120" r="1.5"/><circle cx="300" cy="120" r="1.5"/><circle cx="320" cy="120" r="1.5"/><circle cx="340" cy="120" r="1.5"/><circle cx="360" cy="120" r="1.5"/><circle cx="380" cy="120" r="1.5"/><circle cx="400" cy="120" r="1.5"/><circle cx="420" cy="120" r="1.5"/>
                <circle cx="55" cy="140" r="1.5"/><circle cx="75" cy="140" r="1.5"/><circle cx="95" cy="140" r="1.5"/><circle cx="115" cy="140" r="1.5"/><circle cx="135" cy="140" r="1.5"/><circle cx="155" cy="140" r="1.5"/><circle cx="175" cy="140" r="1.5"/><circle cx="195" cy="140" r="1.5"/><circle cx="215" cy="140" r="1.5"/><circle cx="235" cy="140" r="1.5"/><circle cx="255" cy="140" r="1.5"/><circle cx="275" cy="140" r="1.5"/><circle cx="295" cy="140" r="1.5"/><circle cx="315" cy="140" r="1.5"/><circle cx="335" cy="140" r="1.5"/><circle cx="355" cy="140" r="1.5"/><circle cx="375" cy="140" r="1.5"/><circle cx="395" cy="140" r="1.5"/><circle cx="415" cy="140" r="1.5"/>
                <circle cx="60" cy="160" r="1.5"/><circle cx="80" cy="160" r="1.5"/><circle cx="100" cy="160" r="1.5"/><circle cx="120" cy="160" r="1.5"/><circle cx="140" cy="160" r="1.5"/><circle cx="160" cy="160" r="1.5"/><circle cx="180" cy="160" r="1.5"/><circle cx="200" cy="160" r="1.5"/><circle cx="220" cy="160" r="1.5"/><circle cx="240" cy="160" r="1.5"/><circle cx="260" cy="160" r="1.5"/><circle cx="280" cy="160" r="1.5"/><circle cx="300" cy="160" r="1.5"/><circle cx="320" cy="160" r="1.5"/><circle cx="340" cy="160" r="1.5"/><circle cx="360" cy="160" r="1.5"/><circle cx="380" cy="160" r="1.5"/><circle cx="400" cy="160" r="1.5"/><circle cx="420" cy="160" r="1.5"/>
                <circle cx="75" cy="180" r="1.5"/><circle cx="95" cy="180" r="1.5"/><circle cx="115" cy="180" r="1.5"/><circle cx="135" cy="180" r="1.5"/><circle cx="155" cy="180" r="1.5"/><circle cx="175" cy="180" r="1.5"/><circle cx="195" cy="180" r="1.5"/><circle cx="215" cy="180" r="1.5"/><circle cx="235" cy="180" r="1.5"/><circle cx="255" cy="180" r="1.5"/><circle cx="275" cy="180" r="1.5"/><circle cx="295" cy="180" r="1.5"/><circle cx="315" cy="180" r="1.5"/><circle cx="335" cy="180" r="1.5"/><circle cx="355" cy="180" r="1.5"/><circle cx="375" cy="180" r="1.5"/><circle cx="395" cy="180" r="1.5"/>
                <circle cx="115" cy="200" r="1.5"/><circle cx="135" cy="200" r="1.5"/><circle cx="155" cy="200" r="1.5"/><circle cx="175" cy="200" r="1.5"/><circle cx="195" cy="200" r="1.5"/><circle cx="215" cy="200" r="1.5"/><circle cx="235" cy="200" r="1.5"/><circle cx="255" cy="200" r="1.5"/><circle cx="275" cy="200" r="1.5"/><circle cx="295" cy="200" r="1.5"/><circle cx="315" cy="200" r="1.5"/><circle cx="335" cy="200" r="1.5"/><circle cx="355" cy="200" r="1.5"/><circle cx="375" cy="200" r="1.5"/>
                <circle cx="195" cy="220" r="1.5"/><circle cx="215" cy="220" r="1.5"/><circle cx="235" cy="220" r="1.5"/><circle cx="255" cy="220" r="1.5"/><circle cx="275" cy="220" r="1.5"/><circle cx="295" cy="220" r="1.5"/><circle cx="315" cy="220" r="1.5"/><circle cx="335" cy="220" r="1.5"/><circle cx="355" cy="220" r="1.5"/>
                <circle cx="215" cy="240" r="1.5"/><circle cx="235" cy="240" r="1.5"/><circle cx="255" cy="240" r="1.5"/><circle cx="275" cy="240" r="1.5"/>
              </g>

              {/* Arc lines from SJC HQ to active engagements */}
              <g stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" fill="none" strokeDasharray="3 4">
                <path d="M 55 160 Q 70 55 100 100" />
                <path d="M 55 160 Q 105 88 155 140" />
                <path d="M 55 160 Q 125 108 195 160" />
                <path d="M 55 160 Q 155 138 255 220" />
                <path d="M 55 160 Q 195 122 335 200" />
                <path d="M 55 160 Q 230 62 405 120" />
              </g>

              {/* Active engagements */}
              <g>
                <circle cx="100" cy="100" r="20" fill="url(#aGlow)"/>
                <circle cx="100" cy="100" r="5" fill="#F87171" filter="url(#engGlow)"/>
                <circle cx="155" cy="140" r="20" fill="url(#aGlow)"/>
                <circle cx="155" cy="140" r="5" fill="#F87171" filter="url(#engGlow)"/>
                <circle cx="195" cy="160" r="20" fill="url(#aGlow)"/>
                <circle cx="195" cy="160" r="5" fill="#F87171" filter="url(#engGlow)"/>
                <circle cx="255" cy="220" r="20" fill="url(#aGlow)"/>
                <circle cx="255" cy="220" r="5" fill="#F87171" filter="url(#engGlow)"/>
                <circle cx="335" cy="200" r="20" fill="url(#aGlow)"/>
                <circle cx="335" cy="200" r="5" fill="#F87171" filter="url(#engGlow)"/>
                <circle cx="405" cy="120" r="20" fill="url(#aGlow)"/>
                <circle cx="405" cy="120" r="5" fill="#F87171" filter="url(#engGlow)"/>
              </g>

              {/* Pursuits */}
              <g>
                <circle cx="80" cy="140" r="15" fill="url(#bGlow)"/>
                <circle cx="80" cy="140" r="4" fill="#60A5FA" filter="url(#engGlow)"/>
                <circle cx="245" cy="140" r="15" fill="url(#bGlow)"/>
                <circle cx="245" cy="140" r="4" fill="#60A5FA" filter="url(#engGlow)"/>
                <circle cx="295" cy="160" r="15" fill="url(#bGlow)"/>
                <circle cx="295" cy="160" r="4" fill="#60A5FA" filter="url(#engGlow)"/>
                <circle cx="365" cy="160" r="15" fill="url(#bGlow)"/>
                <circle cx="365" cy="160" r="4" fill="#60A5FA" filter="url(#engGlow)"/>
                <circle cx="385" cy="140" r="15" fill="url(#bGlow)"/>
                <circle cx="385" cy="140" r="4" fill="#60A5FA" filter="url(#engGlow)"/>
              </g>

              {/* SJC HQ marker */}
              <g>
                <circle cx="55" cy="160" r="11" fill="url(#hqGlow)"/>
                <circle cx="55" cy="160" r="5.5" fill="none" stroke="rgba(255,255,255,0.88)" strokeWidth="1.5"/>
                <circle cx="55" cy="160" r="2" fill="rgba(255,255,255,0.88)"/>
                <text x="65" y="157" fontFamily="JetBrains Mono,monospace" fontSize="8.5" fontWeight="600" fill="rgba(255,255,255,0.62)" letterSpacing="0.08em">SJC · HQ</text>
              </g>
            </svg>

            <div className="foot">
              <div className="item">
                <div className="v">
                  <span className="key-dot key-red" aria-hidden="true" />
                  6
                </div>
                <span className="l">Active</span>
              </div>
              <div className="item">
                <div className="v">
                  <span className="key-dot key-blue" aria-hidden="true" />
                  5
                </div>
                <span className="l">Pursuits</span>
              </div>
              <div className="item">
                <div className="v">11</div>
                <span className="l">States Engaged</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* CREDENTIALS BAR */}
      <div className="creds-bar">
        <div className="wrap">
          <div className="cred-item">
            <span className="cred-l">NAICS</span>
            <span className="cred-v mono">541512 · 541511 · 541519</span>
          </div>
          <span className="cred-sep" />
          <div className="cred-item">
            <span className="cred-l">NIGP</span>
            <span className="cred-v mono">918&#8209;24 · 918&#8209;00 · 918&#8209;46</span>
          </div>
          <span className="cred-sep" />
          <div className="cred-item">
            <span className="cred-l">U.S. Office</span>
            <span className="cred-v">San Jose, California</span>
          </div>
          <span className="cred-sep" />
          <div className="cred-item">
            <span className="cred-l">Founded</span>
            <span className="cred-v mono">2004 · 22 yrs</span>
          </div>
        </div>
      </div>

      {/* PROOF STRIP */}
      <section className="proof">
        <div className="wrap">
          <div className="head">
            <h3>Twenty&#8209;two years of delivery, in numbers.</h3>
            <p>Verifiable on request. We do not publish what we cannot defend.</p>
          </div>
          <div className="stat">
            <div className="v">22<sup>+</sup></div>
            <div className="l">Years operating</div>
          </div>
          <div className="stat">
            <div className="v">200<sup>+</sup></div>
            <div className="l">Engineers on bench</div>
          </div>
          <div className="stat">
            <div className="v">150<sup>+</sup></div>
            <div className="l">Engagements shipped</div>
          </div>
          <div className="stat">
            <div className="v">99<sup>%</sup></div>
            <div className="l">On&#8209;time delivery</div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Services</span>
              <h2>Five practices, equally staffed.</h2>
            </div>
            <div>
              <p className="lede">
                Each practice is led by senior engineers who have shipped this work in
                production. We bring playbooks, reference architectures, and the
                discipline to land a transition without breaking the agency that depends
                on it.
              </p>
            </div>
          </div>

          <div className="services-grid">
            <article className="svc">
              <div className="ix">01 / Legacy</div>
              <div className="icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <rect x="3" y="4" width="18" height="6" rx="1"/>
                  <rect x="3" y="14" width="18" height="6" rx="1"/>
                  <circle cx="7" cy="7" r=".9" fill="currentColor"/>
                  <circle cx="7" cy="17" r=".9" fill="currentColor"/>
                  <path d="M11 7h6M11 17h6"/>
                </svg>
              </div>
              <h3>Legacy system modernization</h3>
              <p>Mainframe, AS/400, and aging .NET monoliths unwound into service-oriented architectures without a high-risk big-bang cutover.</p>
              <div className="meta">
                <span>Strangler-Fig</span><span>COBOL</span><span>Parallel-Run</span>
              </div>
              <a href="#" className="more">Explore practice <span aria-hidden="true">→</span></a>
            </article>

            <article className="svc">
              <div className="ix">02 / Cloud</div>
              <div className="icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M7 18a4 4 0 110-8 6 6 0 0111.6 1.5A3.5 3.5 0 0117 18H7z"/>
                </svg>
              </div>
              <h3>Agency cloud migration</h3>
              <p>StateRAMP-aligned migrations onto AWS GovCloud, Azure Government, and on-prem hybrid landing zones with workload-risk tiering.</p>
              <div className="meta">
                <span>AWS GovCloud</span><span>Azure Gov</span><span>Landing Zones</span>
              </div>
              <a href="#" className="more">Explore practice <span aria-hidden="true">→</span></a>
            </article>

            <article className="svc">
              <div className="ix">03 / Strategy</div>
              <div className="icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>
                </svg>
              </div>
              <h3>State IT strategic planning</h3>
              <p>Multi-year roadmaps grounded in enterprise architecture, federal funding cycles, and the legislative calendars that determine what gets built.</p>
              <div className="meta">
                <span>EA Frameworks</span><span>Roadmaps</span><span>Funding Alignment</span>
              </div>
              <a href="#" className="more">Explore practice <span aria-hidden="true">→</span></a>
            </article>

            <article className="svc">
              <div className="ix">04 / CX</div>
              <div className="icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="12" cy="8" r="3.5"/>
                  <path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/>
                </svg>
              </div>
              <h3>Government customer experience</h3>
              <p>Citizen-facing portals, benefits applications, and license workflows that meet WCAG 2.1 AA and reduce phone-channel deflection measurably.</p>
              <div className="meta">
                <span>WCAG 2.1 AA</span><span>Plain Language</span><span>Self-Service Portals</span><span>Benefits Workflows</span>
              </div>
              <a href="#" className="more">Explore practice <span aria-hidden="true">→</span></a>
            </article>

            <article className="svc">
              <div className="ix">05 / Data</div>
              <div className="icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <ellipse cx="12" cy="5.5" rx="8" ry="2.5"/>
                  <path d="M4 5.5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6M4 11.5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6"/>
                </svg>
              </div>
              <h3>State data governance</h3>
              <p>End-to-end frameworks for classification, stewardship, master-data management, and privacy controls aligned to state CIO directives.</p>
              <div className="meta">
                <span>Data Classification</span><span>MDM</span><span>Privacy Controls</span><span>Federated Reporting</span>
              </div>
              <a href="#" className="more">Explore practice <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="sectors" id="sectors">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">SLED Sectors</span>
              <h2>The audiences we serve.</h2>
            </div>
            <div>
              <p className="lede">
                The work is the same. The buyers are not. A state CIO does not speak the
                same language as a community-college CTO. Each sector below represents an
                active practice with named clients and current pursuits.
              </p>
            </div>
          </div>

          <div className="sectors-grid">
            <article className="sec">
              <div className="tag"><span>State</span><span className="ix">01</span></div>
              <h3>State government</h3>
              <p>Cabinet agencies, multi-program platforms, and the legacy systems that statutorily cannot be turned off.</p>
              <div className="topics">
                <div className="lbl">Typical pursuit</div>
                <ul>
                  <li>HHS modernization</li>
                  <li>Licensing &amp; revenue platforms</li>
                  <li>Cross-agency identity</li>
                </ul>
              </div>
            </article>

            <article className="sec">
              <div className="tag"><span>Local</span><span className="ix">02</span></div>
              <h3>Cities &amp; counties</h3>
              <p>Public works, code enforcement, 311 modernization, and resident-facing portals that have to work the first time.</p>
              <div className="topics">
                <div className="lbl">Typical pursuit</div>
                <ul>
                  <li>Resident services portals</li>
                  <li>Public-works workflows</li>
                  <li>311 &amp; case management</li>
                </ul>
              </div>
            </article>

            <article className="sec">
              <div className="tag"><span>Higher Ed</span><span className="ix">03</span></div>
              <h3>Higher education</h3>
              <p>Student information systems, registrar-grade integrations, and the long modernizations that span a chancellor&#39;s term.</p>
              <div className="topics">
                <div className="lbl">Typical pursuit</div>
                <ul>
                  <li>SIS &amp; ERP modernization</li>
                  <li>Research administration</li>
                  <li>SSO consolidation</li>
                </ul>
              </div>
            </article>

            <article className="sec">
              <div className="tag"><span>K&#8211;12</span><span className="ix">04</span></div>
              <h3>K&#8211;12 districts</h3>
              <p>State education agencies and large districts; FERPA-careful platforms that have to survive a board meeting.</p>
              <div className="topics">
                <div className="lbl">Typical pursuit</div>
                <ul>
                  <li>Assessment platforms</li>
                  <li>Parent &amp; family portals</li>
                  <li>Longitudinal data systems</li>
                </ul>
              </div>
            </article>

            <article className="sec">
              <div className="tag"><span>Utilities</span><span className="ix">05</span></div>
              <h3>Municipal utilities</h3>
              <p>Water, wastewater, and power utilities — operational technology that does not have the luxury of a maintenance window.</p>
              <div className="topics">
                <div className="lbl">Typical pursuit</div>
                <ul>
                  <li>Customer billing portals</li>
                  <li>SCADA-adjacent integration</li>
                  <li>Regulatory reporting</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* PAST PERFORMANCE */}
      <section className="cases" id="work">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Past Performance</span>
              <h2>Production work, on the record.</h2>
            </div>
            <div>
              <p className="lede">
                Two engagements that illustrate the shape of what we ship. Full case
                studies, references, and unredacted past&#8209;performance write&#8209;ups
                available to qualified primes and procurement officers under NDA.
              </p>
            </div>
          </div>

          <div className="case-grid">
            <article className="case">
              <div className="head-bar">
                <span>Case Study · 001</span>
                <span className="ref">RFP 26&#8209;022 / South Platte Renew</span>
              </div>
              <h3>Citizen services portal rebuild for a Colorado municipality.</h3>
              <div className="agency">City of Englewood, Colorado · Prime: CollabP</div>
              <p className="body-text">
                A 14&#8209;year&#8209;old portal handling utility billing, code-compliance
                complaints, and permit applications had reached the point at which it cost
                the city more in support tickets than in software licensing. We rebuilt the
                front end on a WCAG 2.1 AA stack, modernized the underlying APIs, and moved
                the workload onto a containerized footprint. The cutover ran in parallel with
                the legacy system for 90 days; zero unplanned outages at switchover.
              </p>
              <div className="metrics">
                <div className="m">
                  <div className="v">$300<sub>K</sub></div>
                  <div className="l">Engagement Value</div>
                </div>
                <div className="m">
                  <div className="v">90<sub>d</sub></div>
                  <div className="l">Parallel-Run</div>
                </div>
                <div className="m">
                  <div className="v">41<sub>%</sub></div>
                  <div className="l">Ticket Reduction</div>
                </div>
              </div>
              <div className="tags">
                <span>WCAG 2.1 AA</span><span>Cloud-Native</span><span>Container Migration</span>
              </div>
              <a href="#" className="read">Read case study →</a>
            </article>

            <article className="case">
              <div className="head-bar">
                <span>Case Study · 002</span>
                <span className="ref">Confidential</span>
              </div>
              <h3>State agency legacy decommission and cloud lift.</h3>
              <div className="agency">Western U.S. State Agency · Prime-Sub Engagement</div>
              <p className="body-text">
                A licensing system serving 1.4M residents had to come off depreciating
                hardware before fiscal year&#8209;end. We tiered the workload by sensitivity,
                moved low-risk components first on a six-week sprint, then validated the
                high-risk batch workload on a parallel cloud cluster for two full reporting
                cycles before final cutover.
              </p>
              <div className="metrics">
                <div className="m">
                  <div className="v">1.4<sub>M</sub></div>
                  <div className="l">Residents Served</div>
                </div>
                <div className="m">
                  <div className="v">18<sub>wk</sub></div>
                  <div className="l">Award → GA</div>
                </div>
                <div className="m">
                  <div className="v">0</div>
                  <div className="l">Unplanned Outages</div>
                </div>
              </div>
              <div className="tags">
                <span>AWS GovCloud</span><span>Legacy Decom</span><span>Batch Validation</span>
              </div>
              <a href="#" className="read">Read case study →</a>
            </article>
          </div>
        </div>
      </section>

      {/* TEAMING */}
      <section className="teaming" id="teaming">
        <div className="wrap">
          <div className="left">
            <span className="eyebrow">Teaming with Primes</span>
            <h2>The specialist bench primes scale into.</h2>
            <p className="lede">
              Most state work is awarded to prime integrators who need a specialist bench
              they can scale into. We bring senior engineers, predictable delivery, and
              IP-free teaming agreements that let your capture team move fast.
            </p>
            <ul>
              <li>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/>
                </svg>
                <div>
                  <strong>Flexible teaming structures.</strong>
                  <span className="detail">Standard NDA walk-ins through full mentor-protégé arrangements.</span>
                </div>
              </li>
              <li>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/>
                </svg>
                <div>
                  <strong>Capture support.</strong>
                  <span className="detail">Past-performance write-ups, staffing plans, and pricing inputs against your proposal calendar.</span>
                </div>
              </li>
              <li>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/>
                </svg>
                <div>
                  <strong>No IP friction.</strong>
                  <span className="detail">Work-for-hire by default. Your IP, your customer relationship, your renewal.</span>
                </div>
              </li>
              <li>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/>
                </svg>
                <div>
                  <strong>One business day intake.</strong>
                  <span className="detail">NDAs and capability documents move on the same business day, U.S. Pacific time.</span>
                </div>
              </li>
            </ul>
          </div>

          <aside className="primes-card">
            <div className="pc-head">
              <span className="ttl">Teaming Register</span>
              <span>Active · 2026</span>
            </div>
            <div className="pc-body">
              <div className="featured">
                <div className="mark">Cp</div>
                <div className="info">
                  <strong>CollabP</strong>
                  Active prime relationship across South Platte Renew, City of Englewood, and adjacent municipal pursuits.
                </div>
              </div>
              <h6>Open to teaming with</h6>
              <div className="other">
                <div className="op">
                  <div className="name">SI / Federal Primes</div>
                  <div className="role">Tier-1 integrators</div>
                </div>
                <div className="op">
                  <div className="name">8(a) / SDB Primes</div>
                  <div className="role">Set-aside vehicles</div>
                </div>
                <div className="op">
                  <div className="name">Vertical SaaS</div>
                  <div className="role">Platform implementation</div>
                </div>
              </div>
            </div>
            <div className="pc-foot">
              Reference letters &amp; past-performance write-ups released to qualified primes under NDA.
            </div>
          </aside>
        </div>
      </section>

      {/* COMPLIANCE STRIP */}
      <section className="compliance" id="compliance">
        <div className="wrap">
          <div>
            <span className="eyebrow" style={{ color: "#F6B43B" }}>Compliance Posture</span>
            <h3>Audit&#8209;ready where it counts. Aligned where it doesn&#39;t yet.</h3>
            <p className="lede">
              We do not overclaim certifications. The list below reflects what we hold
              today and what we are actively building toward — verifiable on request.
            </p>
          </div>
          <div className="badges">
            <div className="b"><span className="status" aria-hidden="true" /><span className="name">ISO 27001</span><span className="note">Certified</span></div>
            <div className="b"><span className="status" aria-hidden="true" /><span className="name">SOC 2 Type II</span><span className="note">Active annual audit</span></div>
            <div className="b"><span className="status" aria-hidden="true" /><span className="name">CMMI Level 3</span><span className="note">Appraised engineering</span></div>
            <div className="b"><span className="status" aria-hidden="true" /><span className="name">HIPAA</span><span className="note">Delivery experience</span></div>
            <div className="b aware"><span className="status" /><span className="name">WCAG 2.1 AA</span><span className="note">Embedded in delivery</span></div>
            <div className="b aware"><span className="status" /><span className="name">CMMC</span><span className="note">Aware · roadmap 2026</span></div>
            <div className="b aware"><span className="status" /><span className="name">FedRAMP</span><span className="note">Aligned via partners</span></div>
            <div className="b aware"><span className="status" /><span className="name">StateRAMP</span><span className="note">Aligned · control mapping</span></div>
          </div>
        </div>
      </section>

      {/* WHY INTAGLEO */}
      <section className="why">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow center">Why Intagleo</span>
            <h2>Four reasons primes keep our number on their bench.</h2>
            <p className="lede">
              A senior engineering practice with the institutional discipline state work
              demands and the speed prime contractors expect from a specialist sub.
            </p>
          </div>

          <div className="why-grid">
            <div className="why-item">
              <div className="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="8.5" cy="7" r="4"/>
                  <path d="M20 8v6M23 11h-6"/>
                </svg>
              </div>
              <h4>Senior engineers stay on the work</h4>
              <p>The architect who scopes the engagement is the architect on the standup three months in. No bait&#8209;and&#8209;switch staffing. The proposal team is delivery&#8209;accountable, by policy.</p>
            </div>
            <div className="why-item">
              <div className="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <h4>Follow&#8209;the&#8209;sun delivery</h4>
              <p>Four delivery centers across three time zones mean production incidents are owned around the clock without the rate premium of an all&#8209;U.S. bench.</p>
            </div>
            <div className="why-item">
              <div className="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <rect x="3" y="4" width="18" height="16" rx="2"/>
                  <path d="M3 10h18M8 4v16"/>
                </svg>
              </div>
              <h4>Built to be sub&#8209;able</h4>
              <p>Standard work&#8209;for&#8209;hire IP terms, fast NDA intake, capture artifacts on request. Easy for your contracts team to clear us into a proposal.</p>
            </div>
            <div className="why-item">
              <div className="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M12 2L4 6v6c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V6l-8-4z"/>
                  <path d="M9 12l2 2 4-4"/>
                </svg>
              </div>
              <h4>Twenty&#8209;two years, three cycles</h4>
              <p>We have shipped through 2008, COVID, and the current rate&#8209;driven contraction. The firm a state CIO can call again in 2032 and find the same lights on.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner" id="contact">
        <div className="wrap">
          <div>
            <span className="eyebrow" style={{ color: "#F6B43B" }}>Schedule a Briefing</span>
            <h2 style={{ marginTop: "18px" }}>Send the RFP. We&#39;ll send the bench.</h2>
            <p className="lede">
              Briefings are 30 minutes, run by a delivery lead and a U.S.-based account
              director — not sales. We bring relevant past performance, a redacted staffing
              plan, and a frank read on whether we&#39;re the right partner for your pursuit.
            </p>
            <div className="actions">
              <a href="#" className="btn btn-light">
                Schedule a Briefing <span className="arr">→</span>
              </a>
              <a href="/us-sled/capability-statement" className="btn btn-outline-light">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/>
                </svg>
                Capability Statement
              </a>
            </div>
          </div>

          <aside className="contact-card">
            <div className="head">U.S. Public Sector Contact</div>
            <div className="row">
              <span className="l">Practice Lead</span>
              <span className="v">Asad Ijaz<br/>Director, U.S. SLED</span>
            </div>
            <div className="row">
              <span className="l">Office</span>
              <span className="v">
                <span className="mono">2670 S White Rd, Ste 125<br/>San Jose, CA 95148</span>
              </span>
            </div>
            <div className="row">
              <span className="l">Phone</span>
              <span className="v"><span className="mono">+1 (408) 555&#8209;0100</span></span>
            </div>
            <div className="row">
              <span className="l">Email</span>
              <span className="v"><span className="mono">sled@intagleo.com</span></span>
            </div>
            <div className="row">
              <span className="l">Response</span>
              <span className="v">Within 1 business day</span>
            </div>
          </aside>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="foot">
        <div className="wrap">
          <div className="brand-block">
            <a href="#" className="brand">
              <BrandLockup />
              <div className="div" aria-hidden="true" />
              <div className="practice">U.S. Public Sector</div>
            </a>
            <div className="addr">
              <strong>Intagleo Systems, Inc.</strong>
              2670 S White Road, Suite 125<br/>
              San Jose, California 95148<br/>
              United States
            </div>
            <div style={{ marginTop: "18px", fontFamily: "var(--font-mono)", fontSize: "13px", color: "rgba(255,255,255,.78)" }}>
              +1 (408) 555&#8209;0100<br/>
              sled@intagleo.com
            </div>
          </div>

          <div>
            <h5>Procurement Codes</h5>
            <ul>
              <li className="code-line"><span className="k">NAICS</span><span>541512</span></li>
              <li className="code-line"><span className="k">NAICS</span><span>541511</span></li>
              <li className="code-line"><span className="k">NAICS</span><span>541519</span></li>
              <li className="code-line"><span className="k">NIGP</span><span>918&#8209;24</span></li>
              <li className="code-line"><span className="k">NIGP</span><span>918&#8209;00</span></li>
              <li className="code-line"><span className="k">NIGP</span><span>918&#8209;46</span></li>
            </ul>
          </div>

          <div>
            <h5>SLED Practice</h5>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#sectors">SLED Sectors</a></li>
              <li><a href="#work">Past Performance</a></li>
              <li><a href="#teaming">Teaming</a></li>
              <li><a href="#compliance">Compliance</a></li>
              <li><a href="#contact">Schedule a Briefing</a></li>
            </ul>
          </div>

          <div>
            <h5>Intagleo Worldwide</h5>
            <ul>
              <li><a href="#">intagleo.com (Corporate)</a></li>
              <li><a href="#">London — United Kingdom</a></li>
              <li><a href="#">Dubai — United Arab Emirates</a></li>
              <li><a href="#">Lahore — Delivery Center</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>
        </div>

        <div className="wrap legal">
          <span>© 2026 Intagleo Systems, Inc. · All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
