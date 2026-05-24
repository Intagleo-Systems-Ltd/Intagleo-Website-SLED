import type { Metadata } from "next";
import "../us-sled.css";
import "./cap-statement.css";
import { BrandLockup } from "../BrandLockup";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "Capability Statement — Intagleo Systems U.S. Public Sector",
  description:
    "Senior engineering for SLED prime contractors. Legacy modernization, cloud migration, CX, and data governance — 22 years, 150+ engagements, 99% on-time.",
};

export default function CapabilityStatementPage() {
  return (
    <div className="sled-root cap-root">

      {/* ── Action bar ─────────────────────────────────────────── */}
      <div className="cap-actions no-print">
        <a href="/us-sled" className="cap-back-link">← Back to site</a>
        <PrintButton />
      </div>

      {/* ── Document header ────────────────────────────────────── */}
      <header className="cap-hdr">
        <div className="cap-hdr-top">

          <div className="cap-brand-col">
            <BrandLockup />
            <span className="cap-practice-tag">U.S. Public Sector Practice</span>
            <p className="cap-tagline">
              Senior engineering for state, local &amp; education prime contractors.
              Founded 2004 · San Jose, California.
            </p>
          </div>

          <div className="cap-title-col">
            <p className="cap-pre-title">SLED Prime Subcontractor</p>
            <h1 className="cap-h1">
              Capability<span>Statement</span>
            </h1>
            <span className="cap-doc-type">Current · 2026</span>
          </div>

        </div>

        {/* At-a-glance pills */}
        <div className="cap-pills">
          <div className="cap-pill">
            <span className="cap-pill-l">Founded</span>
            <span className="cap-pill-v">2004 · 22 Years</span>
          </div>
          <div className="cap-pill">
            <span className="cap-pill-l">U.S. Headquarters</span>
            <span className="cap-pill-v">San Jose, California</span>
          </div>
          <div className="cap-pill">
            <span className="cap-pill-l">Engineering Bench</span>
            <span className="cap-pill-v">200+ Senior Engineers</span>
          </div>
          <div className="cap-pill">
            <span className="cap-pill-l">Gov Engagements</span>
            <span className="cap-pill-v">150+ Shipped</span>
          </div>
          <div className="cap-pill">
            <span className="cap-pill-l">On-Time Delivery</span>
            <span className="cap-pill-v">99%</span>
          </div>
        </div>
      </header>

      {/* ── Intro: Who We Are + Core Capabilities ──────────────── */}
      <section className="cap-intro">

        <div className="cap-who">
          <span className="cap-sh">Who We Are</span>
          <p>
            Intagleo Systems is a senior engineering firm built to serve as a
            reliable sub on SLED prime contracts. We bring 200+ engineers across four
            delivery centers, 22 years of public-sector delivery, and the institutional
            discipline state agencies require — without the overhead that slows most
            integrators down.
          </p>
          <p>
            We do not prime directly. That makes us an asset, not a competitor, to
            the primes who need a dependable specialist bench they can scale into on
            short notice.
          </p>

          <div className="cap-ids">
            <p className="cap-ids-title">Procurement Registration</p>
            <div className="cap-id-row">
              <span className="cap-id-l">NAICS</span>
              <span className="cap-id-v">541512 · 541511 · 541519</span>
            </div>
            <div className="cap-id-row">
              <span className="cap-id-l">NIGP</span>
              <span className="cap-id-v">918&#8209;24 · 918&#8209;00 · 918&#8209;46</span>
            </div>
            <div className="cap-id-row">
              <span className="cap-id-l">UEI</span>
              <span className="cap-id-v">[To Be Inserted]</span>
            </div>
            <div className="cap-id-row">
              <span className="cap-id-l">CAGE</span>
              <span className="cap-id-v">[To Be Inserted]</span>
            </div>
            <div className="cap-id-row">
              <span className="cap-id-l">SAM.gov</span>
              <span className="cap-id-v">Registered</span>
            </div>
          </div>
        </div>

        <div className="cap-caps">
          <span className="cap-sh">Core Capabilities</span>
          <div className="cap-cap-grid">

            <div className="cap-cap-item">
              <div className="cap-cap-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <rect x="3" y="4" width="18" height="6" rx="1"/>
                  <rect x="3" y="14" width="18" height="6" rx="1"/>
                  <circle cx="7" cy="7" r=".9" fill="currentColor"/>
                  <circle cx="7" cy="17" r=".9" fill="currentColor"/>
                  <path d="M11 7h6M11 17h6"/>
                </svg>
              </div>
              <div>
                <strong>Legacy System Modernization</strong>
                <p>Mainframe, AS/400, aging .NET monoliths unwound into service-oriented architectures — no high-risk big-bang cutover.</p>
              </div>
            </div>

            <div className="cap-cap-item">
              <div className="cap-cap-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M7 18a4 4 0 110-8 6 6 0 0111.6 1.5A3.5 3.5 0 0117 18H7z"/>
                </svg>
              </div>
              <div>
                <strong>Agency Cloud Migration</strong>
                <p>StateRAMP-aligned migrations onto AWS GovCloud and Azure Government with workload-risk tiering and hybrid landing zones.</p>
              </div>
            </div>

            <div className="cap-cap-item">
              <div className="cap-cap-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>
                </svg>
              </div>
              <div>
                <strong>State IT Strategic Planning</strong>
                <p>Multi-year roadmaps grounded in enterprise architecture, federal funding cycles, and legislative calendars.</p>
              </div>
            </div>

            <div className="cap-cap-item">
              <div className="cap-cap-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="12" cy="8" r="3.5"/>
                  <path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/>
                </svg>
              </div>
              <div>
                <strong>Government Customer Experience</strong>
                <p>Citizen portals, benefits applications, and license workflows meeting WCAG 2.1 AA — measurable phone-channel deflection.</p>
              </div>
            </div>

            <div className="cap-cap-item">
              <div className="cap-cap-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <ellipse cx="12" cy="5.5" rx="8" ry="2.5"/>
                  <path d="M4 5.5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6M4 11.5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6"/>
                </svg>
              </div>
              <div>
                <strong>State Data Governance</strong>
                <p>Classification, stewardship, MDM, and privacy controls aligned to state CIO directives and FERPA/HIPAA requirements.</p>
              </div>
            </div>

            <div className="cap-cap-item">
              <div className="cap-cap-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <div>
                <strong>Capture &amp; Proposal Support</strong>
                <p>Past-performance write-ups, named staffing plans, and pricing inputs ready for your proposal calendar — same-day NDA intake.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Impact strip ───────────────────────────────────────── */}
      <div className="cap-impact" role="region" aria-label="Key metrics">
        <div className="cap-impact-item">
          <div className="cap-impact-n">22<sup>+</sup></div>
          <div className="cap-impact-l">Years operating</div>
        </div>
        <div className="cap-impact-item">
          <div className="cap-impact-n">200<sup>+</sup></div>
          <div className="cap-impact-l">Senior engineers on bench</div>
        </div>
        <div className="cap-impact-item">
          <div className="cap-impact-n">150<sup>+</sup></div>
          <div className="cap-impact-l">Gov engagements shipped</div>
        </div>
        <div className="cap-impact-item">
          <div className="cap-impact-n">99<sup>%</sup></div>
          <div className="cap-impact-l">On-time delivery rate</div>
        </div>
        <div className="cap-impact-item">
          <div className="cap-impact-n">4</div>
          <div className="cap-impact-l">Delivery centers / 3 time zones</div>
        </div>
      </div>

      {/* ── Sectors served ─────────────────────────────────────── */}
      <section className="cap-sectors">
        <span className="cap-sh" style={{ textAlign: "center", display: "block" }}>Sectors We Serve</span>
        <div className="cap-sectors-grid">

          <div className="cap-sector">
            <div className="cap-sector-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>
              </svg>
            </div>
            <div className="cap-sector-name">State Government</div>
            <div className="cap-sector-eg">HHS · Licensing · Revenue · Cross-agency identity</div>
          </div>

          <div className="cap-sector">
            <div className="cap-sector-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div className="cap-sector-name">Cities &amp; Counties</div>
            <div className="cap-sector-eg">311 · Resident portals · Public works</div>
          </div>

          <div className="cap-sector">
            <div className="cap-sector-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
              </svg>
            </div>
            <div className="cap-sector-name">Higher Education</div>
            <div className="cap-sector-eg">SIS · ERP · Research admin · SSO</div>
          </div>

          <div className="cap-sector">
            <div className="cap-sector-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <div className="cap-sector-name">K&#8211;12 Districts</div>
            <div className="cap-sector-eg">Assessment · Longitudinal data · FERPA</div>
          </div>

          <div className="cap-sector">
            <div className="cap-sector-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
            <div className="cap-sector-name">Municipal Utilities</div>
            <div className="cap-sector-eg">Water · Wastewater · OT integration</div>
          </div>

        </div>
      </section>

      {/* ── Why Primes Choose Us + Compliance ──────────────────── */}
      <section className="cap-why-compliance">

        <div className="cap-why">
          <span className="cap-sh">Why Primes Choose Us</span>
          <div className="cap-why-grid">

            <div className="cap-why-item">
              <div className="cap-why-num" aria-hidden="true">01</div>
              <div>
                <strong>Senior engineers stay on the work</strong>
                <p>The architect who scopes the engagement is the architect on the standup three months in. No bait-and-switch staffing — by policy.</p>
              </div>
            </div>

            <div className="cap-why-item">
              <div className="cap-why-num" aria-hidden="true">02</div>
              <div>
                <strong>Follow-the-sun delivery</strong>
                <p>Four delivery centers across three time zones own production incidents around the clock without the rate premium of an all-U.S. bench.</p>
              </div>
            </div>

            <div className="cap-why-item">
              <div className="cap-why-num" aria-hidden="true">03</div>
              <div>
                <strong>Built to be sub-able</strong>
                <p>Work-for-hire IP by default. Same-day NDA intake, U.S. Pacific time. Capture artifacts ready on request — easy for your contracts team to clear us.</p>
              </div>
            </div>

            <div className="cap-why-item">
              <div className="cap-why-num" aria-hidden="true">04</div>
              <div>
                <strong>22 years, three economic cycles</strong>
                <p>We have shipped through 2008, COVID, and the current rate-driven contraction. The firm state CIOs can call in 2032 and find the same lights on.</p>
              </div>
            </div>

          </div>
        </div>

        <div className="cap-compliance">
          <span className="cap-sh">Compliance Posture</span>
          <p className="cap-compliance-note">We do not overclaim. Verifiable on request.</p>
          <div className="cap-badges">
            <div className="cap-badge cap-badge-active">
              <span className="cap-badge-dot" aria-hidden="true" />
              <div><strong>ISO 27001</strong><span className="cap-badge-note">Certified</span></div>
            </div>
            <div className="cap-badge cap-badge-active">
              <span className="cap-badge-dot" aria-hidden="true" />
              <div><strong>SOC 2 Type II</strong><span className="cap-badge-note">Active annual audit</span></div>
            </div>
            <div className="cap-badge cap-badge-active">
              <span className="cap-badge-dot" aria-hidden="true" />
              <div><strong>CMMI Level 3</strong><span className="cap-badge-note">Appraised engineering</span></div>
            </div>
            <div className="cap-badge cap-badge-active">
              <span className="cap-badge-dot" aria-hidden="true" />
              <div><strong>HIPAA</strong><span className="cap-badge-note">Delivery experience</span></div>
            </div>
            <div className="cap-badge cap-badge-aware">
              <span className="cap-badge-dot" aria-hidden="true" />
              <div><strong>WCAG 2.1 AA</strong><span className="cap-badge-note">Embedded in delivery</span></div>
            </div>
            <div className="cap-badge cap-badge-aware">
              <span className="cap-badge-dot" aria-hidden="true" />
              <div><strong>StateRAMP</strong><span className="cap-badge-note">Aligned · control mapping</span></div>
            </div>
            <div className="cap-badge cap-badge-aware">
              <span className="cap-badge-dot" aria-hidden="true" />
              <div><strong>FedRAMP</strong><span className="cap-badge-note">Aligned via partners</span></div>
            </div>
            <div className="cap-badge cap-badge-roadmap">
              <span className="cap-badge-dot" aria-hidden="true" />
              <div><strong>CMMC</strong><span className="cap-badge-note">Aware · roadmap 2026</span></div>
            </div>
          </div>
        </div>

      </section>

      {/* ── Past performance ───────────────────────────────────── */}
      <section className="cap-perf">
        <span className="cap-sh" style={{ textAlign: "center", display: "block" }}>Past Performance</span>
        <p className="cap-perf-sub">Full case studies and unredacted write-ups available to qualified primes under NDA.</p>

        <div className="cap-perf-grid">

          <article className="cap-case">
            <div className="cap-case-hd">
              <span className="cap-case-tag">Case 001</span>
              <span className="cap-case-client">City of Englewood, CO · Prime: CollabP</span>
            </div>
            <div className="cap-case-body">
              <h3>Citizen services portal rebuild for a Colorado municipality</h3>
              <p>
                A 14&#8209;year&#8209;old portal handling utility billing, code complaints,
                and permit applications rebuilt on a WCAG 2.1 AA stack. APIs modernized.
                Workload containerized. 90&#8209;day parallel run with the legacy system;
                zero unplanned outages at switchover.
              </p>
              <div className="cap-case-metrics">
                <div className="cap-case-m">
                  <span className="cap-case-mv">$300K</span>
                  <span className="cap-case-ml">Value</span>
                </div>
                <div className="cap-case-m">
                  <span className="cap-case-mv">90d</span>
                  <span className="cap-case-ml">Parallel run</span>
                </div>
                <div className="cap-case-m">
                  <span className="cap-case-mv">41%</span>
                  <span className="cap-case-ml">Ticket reduction</span>
                </div>
              </div>
              <div className="cap-case-tags">
                <span>WCAG 2.1 AA</span><span>Cloud-Native</span><span>Container Migration</span>
              </div>
            </div>
          </article>

          <article className="cap-case">
            <div className="cap-case-hd">
              <span className="cap-case-tag">Case 002</span>
              <span className="cap-case-client">Western U.S. State Agency · Confidential</span>
            </div>
            <div className="cap-case-body">
              <h3>Legacy decommission &amp; cloud lift for 1.4M-resident licensing system</h3>
              <p>
                Workload tiered by sensitivity. Low&#8209;risk components moved first on a
                six&#8209;week sprint. High&#8209;risk batch workload validated on a parallel
                cloud cluster for two full reporting cycles before final cutover — all before
                fiscal year&#8209;end.
              </p>
              <div className="cap-case-metrics">
                <div className="cap-case-m">
                  <span className="cap-case-mv">1.4M</span>
                  <span className="cap-case-ml">Residents served</span>
                </div>
                <div className="cap-case-m">
                  <span className="cap-case-mv">18wk</span>
                  <span className="cap-case-ml">Award to GA</span>
                </div>
                <div className="cap-case-m">
                  <span className="cap-case-mv">0</span>
                  <span className="cap-case-ml">Unplanned outages</span>
                </div>
              </div>
              <div className="cap-case-tags">
                <span>AWS GovCloud</span><span>Legacy Decom</span><span>Batch Validation</span>
              </div>
            </div>
          </article>

        </div>
      </section>

      {/* ── Teaming model ──────────────────────────────────────── */}
      <section className="cap-teaming">
        <span className="cap-sh" style={{ textAlign: "center", display: "block" }}>Our Teaming Model</span>
        <p className="cap-teaming-lede">
          Structured from the ground up to be easy for prime contractors to clear into
          proposals and engagements without friction or schedule risk.
        </p>

        <div className="cap-flow">
          <div className="cap-flow-step">
            <div className="cap-flow-n" aria-hidden="true">01</div>
            <strong>Send the RFP</strong>
            <p>NDAs and capability documents move on the same business day, U.S. Pacific time.</p>
          </div>
          <div className="cap-flow-arr" aria-hidden="true">→</div>
          <div className="cap-flow-step">
            <div className="cap-flow-n" aria-hidden="true">02</div>
            <strong>Scope &amp; Bench</strong>
            <p>Named staffing plan and past-performance references matched to your pursuit.</p>
          </div>
          <div className="cap-flow-arr" aria-hidden="true">→</div>
          <div className="cap-flow-step">
            <div className="cap-flow-n" aria-hidden="true">03</div>
            <strong>Proposal Support</strong>
            <p>Write-ups, pricing inputs, and technical sections delivered to your calendar.</p>
          </div>
          <div className="cap-flow-arr" aria-hidden="true">→</div>
          <div className="cap-flow-step">
            <div className="cap-flow-n" aria-hidden="true">04</div>
            <strong>You Lead, We Deliver</strong>
            <p>IP-free work-for-hire by default. Your client, your relationship, your renewal.</p>
          </div>
        </div>

        <div className="cap-teaming-types">
          <div className="cap-tt">
            <strong>SI / Federal Primes</strong>
            <span>Tier-1 integrators</span>
          </div>
          <div className="cap-tt">
            <strong>8(a) / SDB Primes</strong>
            <span>Set-aside vehicles</span>
          </div>
          <div className="cap-tt">
            <strong>Mentor-Protégé</strong>
            <span>Strategic arrangements</span>
          </div>
          <div className="cap-tt">
            <strong>Vertical SaaS</strong>
            <span>Platform implementation</span>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="cap-foot">

        <div className="cap-foot-brand">
          <BrandLockup />
          <span className="cap-foot-practice">U.S. Public Sector Practice</span>
        </div>

        <div className="cap-foot-contact">
          <p className="cap-fc-name">Asad Ijaz</p>
          <p className="cap-fc-title">Director, U.S. SLED</p>
          <p className="cap-fc-detail">
            <span>+1 (408) 555&#8209;0100</span>
            <span className="cap-fc-sep">·</span>
            <span>sled@intagleo.com</span>
          </p>
          <p className="cap-fc-detail">
            <span>2670 S White Rd, Ste 125, San Jose, CA 95148</span>
          </p>
        </div>

        <div className="cap-foot-codes">
          <div className="cap-code-row">
            <span className="cap-code-l">NAICS</span>
            <span className="cap-code-v">541512 · 541511 · 541519</span>
          </div>
          <div className="cap-code-row">
            <span className="cap-code-l">NIGP</span>
            <span className="cap-code-v">918&#8209;24 · 918&#8209;00 · 918&#8209;46</span>
          </div>
          <div className="cap-code-row">
            <span className="cap-code-l">SAM.gov</span>
            <span className="cap-code-v">Registered</span>
          </div>
          <div className="cap-code-row">
            <span className="cap-code-l">Founded</span>
            <span className="cap-code-v">2004 · San Jose, CA</span>
          </div>
        </div>

      </footer>

    </div>
  );
}
