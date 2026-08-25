import Image from 'next/image';
import CaseCard from '../components/CaseCard';
import AnimatedChart from '../components/AnimatedChart';
import ToolCard from '../components/ToolCard';

const cases = [
  { id:'cs1', num:'01', type:'Lead Gen', brand:"Elora's PMU", vertical:'PMU & Korean Esthetics · Multi-city', metric:'Lead volume', value:'↑ 55%' },
  { id:'cs2', num:'02', type:'Turnaround', brand:'Metamorphosis', vertical:'Aesthetic Dermatology · Multi-city', metric:'CTR', value:'↑ 180%' },
  { id:'cs3', num:'03', type:'Traffic', brand:'USI Universal', vertical:'Sports Equipment · E-commerce', metric:'Clicks', value:'↑ 258%' },
  { id:'cs4', num:'04', type:'App Scale', brand:'Uplifty', vertical:'Mental Health App · India', metric:'Reach', value:'↑ 12×' },
  { id:'cs5', num:'05', type:'Lead Gen', brand:'Atharva Realty', vertical:'Residential Real Estate · Pune', metric:'CPL', value:'↓ 57%' },
];

function ChartSVG({ gradId, points, areaPoints }) {
  return (
    <svg viewBox="0 0 400 140" width="100%" height="130">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--red)" stopOpacity=".15" />
          <stop offset="100%" stopColor="var(--red)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="0" y1="20" x2="400" y2="20" stroke="var(--line)" strokeDasharray="4" />
      <line x1="0" y1="70" x2="400" y2="70" stroke="var(--line)" strokeDasharray="4" />
      <line x1="0" y1="120" x2="400" y2="120" stroke="var(--line)" strokeDasharray="4" />
      <polygon className="charea" points={areaPoints} style={{ fill: `url(#${gradId})` }} />
      <polyline className="chline" points={points} />
      {points.split(' ').map((p, i) => {
        const [cx, cy] = p.split(',');
        return <circle key={i} className="chdot" cx={cx} cy={cy} r="5" />;
      })}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav>
        <div className="nav-inner">
          <div className="brand">Saniya <span>Marghani</span></div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#tools">Tools</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-cta" href="#contact">Get in touch</a>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero">
        <div className="wrap">
          <div className="hero-tag">Performance Marketer · T-Rex Agency · Pune</div>
          <h1>Spend is easy.<br />Pipeline is <em>earned.</em></h1>
          <p className="hero-sub">13 months turning live Meta and Google budgets into qualified leads across real estate, aesthetic clinics, e-commerce, and apps — then building the automation and reports that make the results stick.</p>
          <div className="hero-actions">
            <a className="btn-p" href="#work">See the work</a>
            <a className="btn-g" href="#contact">Download résumé</a>
          </div>
          <div className="stats">
            <div className="stat"><div className="stat-n">₹45L+</div><div className="stat-l">Ad spend managed</div></div>
            <div className="stat"><div className="stat-n">27K+</div><div className="stat-l">Leads generated</div></div>
            <div className="stat"><div className="stat-n">84%</div><div className="stat-l">Best CPL reduction</div></div>
            <div className="stat"><div className="stat-n">6</div><div className="stat-l">Active accounts</div></div>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap">
          <div className="stag">About</div>
          <h2>Data in. Decisions out. That&apos;s the job.</h2>
          <div className="about-grid">
            <div>
              <div className="about-text">
                <p>Performance Marketer at <strong>T-Rex Agency</strong> with 13 months of hands-on experience managing paid media across Meta Ads and Google Search for six concurrent client accounts spanning real estate, dermatology clinics, PMU studios, sports e-commerce, and a mental health app.</p>
                <p>I manage end-to-end campaign lifecycles — from audience architecture and creative strategy through budget optimization, A/B testing, and weekly performance reporting. I build client-facing dashboards in Power BI and Excel, automate lead qualification workflows through WATI and Pabbly, and present strategic recommendations directly to founders and marketing heads in weekly GMeet reviews.</p>
                <p>I joined T-Rex as an intern, progressed from ad copywriting to full campaign ownership within six months, and was converted to a full-time role on the strength of the results. I hold certifications from <strong>Meta Blueprint</strong>, <strong>Google Skillshop</strong>, and <strong>Microsoft Power BI</strong>.</p>
                <p>Currently completing a <strong>BBA in International Business &amp; Marketing</strong> from Savitribai Phule Pune University. I speak five languages — English, Hindi, Urdu, Marathi, and French.</p>
              </div>
              <div className="about-details">
                <div><span>●</span> Pune, Maharashtra, India</div>
                <div><span>●</span> 6 months internship + 6 months full-time</div>
                <div><span>●</span> 6 active client accounts</div>
                <div><span>●</span> Meta, Google &amp; Power BI certified</div>
              </div>
            </div>
            <div className="about-photo">
              <Image src="/saniya-photo.png" alt="Saniya Marghani" width={300} height={360} style={{ width: '100%', height: '100%', objectFit: 'cover' }} priority />
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work">
        <div className="wrap">
          <div className="stag">Selected work</div>
          <h2>Five accounts. Real numbers. Every graph earned.</h2>
          <div className="cases-grid">
            {cases.map(c => <CaseCard key={c.id} {...c} />)}
          </div>
        </div>
      </section>

      {/* CS1: ELORA */}
      <div className="cdetail wrap" id="cs1">
        <div className="cd-head"><div><div className="cd-id">Case 01 — Elora&apos;s PMU &amp; Korean Esthetics</div><div className="cd-title">Multi-city PMU clinic — ₹1.5–2.4L/month</div></div><div className="cd-badge">Lead Volume ↑ 55%</div></div>
        <div className="cd-body">
          <div>
            <div className="cd-meta"><div><span>Vertical</span>PMU &amp; Korean Esthetics</div><div><span>Objective</span>Appointment bookings</div><div><span>Duration</span>6 months (ongoing)</div><div><span>Total</span>₹9.67L · 5,760 leads</div></div>
            <ul className="cd-pts"><li>Launched across multiple cities — built city-specific ad sets with localized creative and geo-targeted audiences.</li><li>Tested treatment-specific hooks (brow mapping, lip blush, BB glow) against general clinic branding — treatment-specific won by 2× on CTR.</li><li>Scaled monthly leads from 339 to 1,625 in 4 months while keeping CPL under ₹185.</li><li>Best month: ₹123/lead with 1,625 leads — a 55% volume jump with improved efficiency.</li></ul>
          </div>
          <div>
            <AnimatedChart>
              <h4>Leads per month</h4>
              <ChartSVG gradId="a1" points="60,115 160,65 260,75 340,20" areaPoints="60,115 160,65 260,75 340,20 340,120 60,120" />
              <div className="chlbl"><span>Mar — 339</span><span>Apr — 1,047</span><span>May — 885</span><span>Jun — 1,625</span></div>
              <div className="chres"><span className="lbl">Peak lead volume</span><span className="big">1,625</span></div>
            </AnimatedChart>
            <AnimatedChart>
              <h4>Month-by-month</h4>
              <table className="dtbl"><thead><tr><th>Month</th><th>Spend</th><th>Leads</th><th>CPL</th><th>CTR</th></tr></thead><tbody>
              <tr><td>Mar &apos;26</td><td>₹43K</td><td>339</td><td>₹127</td><td>1.09%</td></tr>
              <tr><td>Apr &apos;26</td><td>₹1.92L</td><td>1,047</td><td>₹183</td><td>1.29%</td></tr>
              <tr><td>May &apos;26</td><td>₹1.55L</td><td>885</td><td>₹175</td><td>1.08%</td></tr>
              <tr className="hi"><td className="hi">Jun &apos;26</td><td className="hi">₹2.01L</td><td className="hi">1,625</td><td className="hi">₹123</td><td className="hi">1.07%</td></tr>
              </tbody></table>
            </AnimatedChart>
          </div>
        </div>
      </div>

      {/* CS2: METAMORPHOSIS */}
      <div className="cdetail wrap" id="cs2">
        <div className="cd-head"><div><div className="cd-id">Case 02 — Metamorphosis Clinic</div><div className="cd-title">Multi-city aesthetic clinic — account turnaround</div></div><div className="cd-badge">CTR ↑ 180%</div></div>
        <div className="cd-body">
          <div>
            <div className="cd-meta"><div><span>Vertical</span>Aesthetic Dermatology</div><div><span>Objective</span>Consultation bookings</div><div><span>Duration</span>6-month turnaround</div><div><span>Total</span>₹41.3L · 8,464 leads</div></div>
            <ul className="cd-pts"><li>Account had drifted to ₹1,600/lead — stale creatives, audience fatigue, no lead form qualification.</li><li>Restructured by treatment type (skin, hair, body) with dedicated creatives and landing pages per city.</li><li>Introduced 10–14 day creative refresh cycle with before/after UGC content.</li><li>CTR: 0.49% → 1.37% (180% up). Leads: 75 → 917/month (12× increase). CPL down 84%.</li></ul>
          </div>
          <div>
            <AnimatedChart>
              <h4>CTR improvement</h4>
              <ChartSVG gradId="a2" points="60,110 200,65 340,20" areaPoints="60,110 200,65 340,20 340,120 60,120" />
              <div className="chlbl"><span>Oct &apos;25 — 0.49%</span><span>Dec &apos;25 — 0.86%</span><span>Mar &apos;26 — 1.37%</span></div>
              <div className="chres"><span className="lbl">CTR improvement</span><span className="big">↑ 180%</span></div>
            </AnimatedChart>
            <AnimatedChart>
              <h4>The turnaround</h4>
              <table className="dtbl"><thead><tr><th>Month</th><th>Spend</th><th>Leads</th><th>CPL</th><th>CTR</th></tr></thead><tbody>
              <tr><td>Oct &apos;25</td><td>₹1.20L</td><td>75</td><td>₹1,600</td><td>0.49%</td></tr>
              <tr><td>Nov &apos;25</td><td>₹78K</td><td>114</td><td>₹689</td><td>0.51%</td></tr>
              <tr className="hi"><td className="hi">Dec &apos;25</td><td className="hi">₹2.41L</td><td className="hi">917</td><td className="hi">₹262</td><td className="hi">0.86%</td></tr>
              <tr><td>Jan &apos;26</td><td>₹2.26L</td><td>852</td><td>₹266</td><td>0.98%</td></tr>
              <tr className="hi"><td className="hi">Mar &apos;26</td><td className="hi">₹2.02L</td><td className="hi">705</td><td className="hi">₹287</td><td className="hi">1.37%</td></tr>
              </tbody></table>
            </AnimatedChart>
          </div>
        </div>
      </div>

      {/* CS3: USI */}
      <div className="cdetail wrap" id="cs3">
        <div className="cd-head"><div><div className="cd-id">Case 03 — USI Universal</div><div className="cd-title">Sports equipment e-commerce — traffic at scale</div></div><div className="cd-badge">Traffic ↑ 258%</div></div>
        <div className="cd-body">
          <div>
            <div className="cd-meta"><div><span>Vertical</span>Sports Equipment · E-commerce</div><div><span>Objective</span>Website traffic &amp; conversions</div><div><span>Duration</span>12 months</div><div><span>Total</span>₹8L · 218K+ clicks</div></div>
            <ul className="cd-pts"><li>Ran traffic and catalog campaigns segmented by sport vertical — cricket, football, fitness.</li><li>Maintained ₹3–4 CPC consistently with ₹3.66 average — below industry benchmarks.</li><li>Scaled monthly clicks from 11.4K to 40.9K over 10 months — 258% increase.</li><li>Hit 1.80% CTR in latest month with 26K+ clicks on ₹1L spend.</li></ul>
          </div>
          <div>
            <AnimatedChart>
              <h4>Monthly clicks</h4>
              <ChartSVG gradId="a3" points="40,100 130,88 220,68 310,38 370,20" areaPoints="40,100 130,88 220,68 310,38 370,20 370,120 40,120" />
              <div className="chlbl"><span>Sep &apos;25 — 11.4K</span><span>Mar &apos;26 — 19.3K</span><span>Jul &apos;26 — 40.9K</span></div>
              <div className="chres"><span className="lbl">Traffic growth</span><span className="big">↑ 258%</span></div>
            </AnimatedChart>
            <AnimatedChart>
              <h4>Key months</h4>
              <table className="dtbl"><thead><tr><th>Month</th><th>Spend</th><th>Clicks</th><th>CPC</th><th>CTR</th></tr></thead><tbody>
              <tr><td>Sep &apos;25</td><td>₹35K</td><td>11,439</td><td>₹3.08</td><td>1.74%</td></tr>
              <tr><td>Feb &apos;26</td><td>₹37K</td><td>14,977</td><td>₹2.47</td><td>2.26%</td></tr>
              <tr><td>Mar &apos;26</td><td>₹67K</td><td>19,258</td><td>₹3.48</td><td>1.65%</td></tr>
              <tr className="hi"><td className="hi">Jul &apos;26</td><td className="hi">₹1.32L</td><td className="hi">40,900</td><td className="hi">₹3.24</td><td className="hi">1.77%</td></tr>
              </tbody></table>
            </AnimatedChart>
          </div>
        </div>
      </div>

      {/* CS4: UPLIFTY */}
      <div className="cdetail wrap" id="cs4">
        <div className="cd-head"><div><div className="cd-id">Case 04 — Uplifty</div><div className="cd-title">Mental health app — awareness at scale</div></div><div className="cd-badge">Reach ↑ 12×</div></div>
        <div className="cd-body">
          <div>
            <div className="cd-meta"><div><span>Vertical</span>Mental Health App</div><div><span>Objective</span>App awareness &amp; installs</div><div><span>Duration</span>10 months</div><div><span>Total</span>₹12.5L · 64.5M impressions</div></div>
            <ul className="cd-pts"><li>Scaled app awareness from cold start — reach grew from 529K to 6.29M/month in 6 months.</li><li>444K+ clicks at ₹2.82 avg CPC — consistently under ₹3 for health/wellness.</li><li>Best month: ₹2.09 CPC with 81K clicks across 5M reach.</li><li>Managed creative rotation across video and static to sustain 0.6–0.99% CTR over 10 months.</li></ul>
          </div>
          <div>
            <AnimatedChart>
              <h4>Monthly reach</h4>
              <ChartSVG gradId="a4" points="40,115 120,100 200,75 280,30 360,20" areaPoints="40,115 120,100 200,75 280,30 360,20 360,120 40,120" />
              <div className="chlbl"><span>Nov &apos;25 — 529K</span><span>Jan &apos;26 — 1.36M</span><span>Apr &apos;26 — 6.29M</span></div>
              <div className="chres"><span className="lbl">Reach scaled</span><span className="big">↑ 12×</span></div>
            </AnimatedChart>
            <AnimatedChart>
              <h4>Key months</h4>
              <table className="dtbl"><thead><tr><th>Month</th><th>Spend</th><th>Reach</th><th>Clicks</th><th>CPC</th></tr></thead><tbody>
              <tr><td>Nov &apos;25</td><td>₹12K</td><td>529K</td><td>3,711</td><td>₹3.21</td></tr>
              <tr><td>Jan &apos;26</td><td>₹77K</td><td>1.36M</td><td>26,880</td><td>₹2.86</td></tr>
              <tr><td>Apr &apos;26</td><td>₹1.97L</td><td>6.29M</td><td>76,832</td><td>₹2.56</td></tr>
              <tr className="hi"><td className="hi">Jun &apos;26</td><td className="hi">₹1.70L</td><td className="hi">5.02M</td><td className="hi">81,104</td><td className="hi">₹2.09</td></tr>
              </tbody></table>
            </AnimatedChart>
          </div>
        </div>
      </div>

      {/* CS5: ATHARVA */}
      <div className="cdetail wrap" id="cs5">
        <div className="cd-head"><div><div className="cd-id">Case 05 — Atharva Realty</div><div className="cd-title">Residential real estate — ₹3.5–7L/month</div></div><div className="cd-badge">13K+ Leads</div></div>
        <div className="cd-body">
          <div>
            <div className="cd-meta"><div><span>Vertical</span>Real Estate · Pune</div><div><span>Objective</span>Site-visit leads</div><div><span>Duration</span>12 months</div><div><span>Total</span>₹44.9L · 13,109 leads</div></div>
            <ul className="cd-pts"><li>Rebuilt broad Advantage+ into tiered audiences: retargeting, lookalikes, interest stacks per project.</li><li>Replaced brochure creatives with UGC walkthrough video — CTR peaked at 2.48%.</li><li>CPL: ₹457 → ₹197 by month 6. Best month: 2,408 leads at ₹213/lead.</li><li>Added WhatsApp auto-qualification — response time under 2 minutes.</li></ul>
          </div>
          <div>
            <AnimatedChart>
              <h4>Monthly leads</h4>
              <ChartSVG gradId="a5" points="50,118 160,50 280,25 360,38" areaPoints="50,118 160,50 280,25 360,38 360,120 50,120" />
              <div className="chlbl"><span>Oct — 30</span><span>Nov — 1,565</span><span>Dec — 2,408</span><span>Jan — 2,179</span></div>
              <div className="chres"><span className="lbl">CPL reduction</span><span className="big">↓ 57%</span></div>
            </AnimatedChart>
            <AnimatedChart>
              <h4>Month-by-month</h4>
              <table className="dtbl"><thead><tr><th>Month</th><th>Spend</th><th>Leads</th><th>CPL</th><th>CTR</th></tr></thead><tbody>
              <tr><td>Nov &apos;23</td><td>₹7.15L</td><td>1,565</td><td>₹457</td><td>1.31%</td></tr>
              <tr className="hi"><td className="hi">Dec &apos;23</td><td className="hi">₹5.12L</td><td className="hi">2,408</td><td className="hi">₹213</td><td className="hi">1.54%</td></tr>
              <tr><td>Jan &apos;24</td><td>₹5.05L</td><td>2,179</td><td>₹232</td><td>2.48%</td></tr>
              <tr><td>May &apos;24</td><td>₹3.50L</td><td>1,779</td><td>₹197</td><td>1.17%</td></tr>
              </tbody></table>
            </AnimatedChart>
          </div>
        </div>
      </div>

      {/* TOOLS */}
      <section id="tools">
        <div className="wrap">
          <div className="stag">Tools &amp; capabilities</div>
          <h2>The stack I run campaigns in.</h2>
          <div className="tcat">Ad Platforms</div>
          <div className="tgrid">
            <ToolCard icon="meta" name="Meta Ads Manager" sub="Facebook & Instagram" />
            <ToolCard icon="google" name="Google Ads" sub="Search campaigns" />
            <ToolCard icon="gtm" name="Google Tag Manager" sub="Conversion tracking" />
          </div>
          <div className="tcat">Analytics &amp; Reporting</div>
          <div className="tgrid">
            <ToolCard icon="ga4" name="Google Analytics 4" sub="Web analytics" />
            <ToolCard icon="powerbi" name="Microsoft Power BI" sub="Dashboards & reporting" />
            <ToolCard icon="excel" name="Excel & Sheets" sub="Data analysis" />
          </div>
          <div className="tcat">Automation &amp; CRM</div>
          <div className="tgrid">
            <ToolCard icon="wati" name="WATI" sub="WhatsApp Business API" />
            <ToolCard icon="pabbly" name="Pabbly Connect" sub="Workflow automation" />
            <ToolCard icon="aisensy" name="AiSensy" sub="WhatsApp marketing" />
          </div>
          <div className="tcat">Productivity &amp; Creative</div>
          <div className="tgrid">
            <ToolCard icon="notion" name="Notion" sub="Project management" />
            <ToolCard icon="canva" name="Canva" sub="Creative design" />
            <ToolCard icon="ai" name="Claude & ChatGPT" sub="AI-assisted workflows" />
            <ToolCard icon="workspace" name="Google Workspace" sub="Docs, Slides, Sheets" />
          </div>
        </div>
      </section>

      {/* CERTS */}
      <section>
        <div className="wrap">
          <div className="stag">Certifications</div>
          <h2>Certified where it counts.</h2>
          <div className="cgrid">
            {['Meta Certified Digital Marketing Associate','Google Analytics 4 (GA4)','Google Search Ads — Skillshop','Microsoft Power BI Data Analyst','Prompt Engineering for Marketers','Project Management Fundamentals'].map((c,i) => (
              <div className="cert" key={i}><div className="cdot" />{c}</div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="wrap">
          <div className="stag">Experience</div>
          <h2>From retail floor to ad account — fast.</h2>
          <div className="tl">
            <div className="tli"><div className="tl-r">Performance Marketer</div><div className="tl-c">T-Rex Agency · Full-time</div><div className="tl-d">Mar 2026 — Present · 6 months</div><div className="tl-p">Managing Meta and Google Ads across 6+ client accounts. Building client-facing dashboards and reports. Implementing WATI and Pabbly automations. Running weekly GMeet reviews with founders, translating data into decisions.</div></div>
            <div className="tli"><div className="tl-r">Performance Marketing Intern</div><div className="tl-c">T-Rex Agency</div><div className="tl-d">Aug 2025 — Feb 2026 · 6 months</div><div className="tl-p">Started with ad copy and creative ideation. Progressed to end-to-end campaign management — setting up campaigns, designing creatives, analysing performance, building dashboards. Converted to full-time on merit.</div></div>
            <div className="tli"><div className="tl-r">Sales Executive</div><div className="tl-c">Levi&apos;s Store · Full-time</div><div className="tl-d">Jul 2024 — Jul 2025 · 1 year</div><div className="tl-p">Customer-facing retail — billing, operations, consultative selling. Built communication and persuasion skills that now show up in client presentations and ad copy.</div></div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section>
        <div className="wrap">
          <div className="stag">Education</div>
          <h2>BBA — International Business &amp; Marketing</h2>
          <div className="tl-c" style={{ marginBottom: 8 }}>Savitribai Phule Pune University · Christ College Pune</div>
          <div className="tl-d">Aug 2023 — May 2026</div>
          <div className="tl-p" style={{ marginTop: 14 }}>Coursework in campaign strategy, global market dynamics, and consumer behaviour. Active in Market Square, case study presentations, and business events. Languages: English, French, Hindi, Urdu, Marathi.</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact">
        <div className="wrap">
          <div className="fgrid">
            <div className="fhl">Let&apos;s talk about what your <span>CPL</span> should actually look like.</div>
            <div className="flinks">
              <a href="mailto:saniyab.marghani@gmail.com">saniyab.marghani@gmail.com</a>
              <a href="https://linkedin.com/in/saniya-marghani-67b433377" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href="#">Download résumé (PDF) ↗</a>
            </div>
          </div>
          <div className="fbot"><span>Saniya Marghani — Performance Marketing</span><span>Pune, India</span></div>
        </div>
      </footer>
    </>
  );
}
