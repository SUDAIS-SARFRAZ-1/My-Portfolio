import { profileData } from "@/data/profile";
import { ventureData as v } from "@/data/venture";
import { Building2, ExternalLink, ArrowDown, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">{title}</h4>
      {children}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200">
          {t}
        </span>
      ))}
    </div>
  );
}

export default function CodTKCaseStudy() {
  return (
    <section id="codtk" className="py-24 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Project card */}
        <Reveal>
          <SpotlightCard className="rounded-3xl p-8 sm:p-12 tech-glass-card shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-400/15 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 border border-indigo-200 text-indigo-700">
                    <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{v.role.toUpperCase()}</span>
                  </span>
                  <span className="text-xs font-mono font-medium text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
                    {v.period}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{v.title}</h3>
                  <p className="text-lg sm:text-xl font-medium text-indigo-600">{v.hook}</p>
                  <p className="text-sm font-mono text-slate-500">&ldquo;{profileData.agency.tagline}&rdquo; · {v.location}</p>
                </div>
                <p className="text-slate-600 text-base leading-relaxed max-w-2xl">{v.overview}</p>
                <Tags items={v.tags} />
              </div>

              <div className="lg:col-span-4 p-6 rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-600/25 flex flex-col gap-3.5">
                <a
                  href={profileData.agency.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-indigo-700 bg-white hover:bg-indigo-50 rounded-xl shadow-lg transition-all"
                >
                  <span>Visit site</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="#codtk-case-study"
                  className="btn-tactile inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-all"
                >
                  <span>Read case study</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Case study */}
        <Reveal>
          <SpotlightCard className="rounded-3xl p-8 sm:p-12 tech-glass-card overflow-hidden">
            <div id="codtk-case-study" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-8">
                <Block title="My role">
                  <Bullets items={v.myRole} />
                </Block>
                <Block title="The problem / why I started CodTK">
                  <p className="text-sm text-slate-600 leading-relaxed">{v.problem}</p>
                </Block>
                <Block title="What I built">
                  <Bullets items={v.built} />
                </Block>
                <Block title="Tech stack">
                  <Tags items={v.techStack} />
                </Block>
              </div>

              <div className="space-y-8">
                <Block title="Business side">
                  <Bullets items={v.business} />
                </Block>
                <Block title="How we work">
                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {v.process.map((step, i) => (
                      <li key={step} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
                        <span className="font-mono font-bold text-indigo-600 mr-2">0{i + 1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                  <p className="text-xs text-slate-500">Fixed quotes · Milestone payments · Contract + NDA · The client owns the source code</p>
                </Block>
                <Block title="Services">
                  <Tags items={v.services} />
                </Block>
                <Block title="Results so far">
                  <Bullets items={v.results} />
                </Block>
                <Block title="What's next">
                  <Bullets items={v.next} />
                </Block>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
