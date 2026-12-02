"use client";
import Link from "next/link";
import { ArrowRight, ShieldCheck, BarChart3, Lock } from "lucide-react";
import { useAudit } from "../AuditContext";

export default function TmpTaskDeskPage() {
  const { openAudit } = useAudit();

  return (
    <div className="pt-28 lg:pt-32" data-testid="tmp-task-desk-page">
      <section className="py-16 lg:py-24 relative overflow-hidden">
        <div className="hero-glow"></div>
        <div className="container-tmp relative max-w-4xl">
          <p className="tmp-label">In-House Reporting Tool</p>
          <h1 className="mt-3 text-5xl lg:text-7xl font-medium tracking-[-0.04em] leading-[1.02] text-white">
            TMP Task Desk
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-zinc-300 leading-relaxed">
            TMP Task Desk is The Marketplace Peeps' in-house reporting tool for the brands we manage. With each brand's permission, it reads their Amazon sales, traffic and advertising figures and shows them against monthly targets, so our team can spot problems early and plan the next steps. Access is read-only: the tool never changes listings, prices or orders, and does not collect shopper personal information.
          </p>

          <div className="mt-8 tmp-card border-[#FF5A1F]/25">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 grid place-items-center rounded-xl bg-[#FF5A1F]/12 text-[#FF5A1F] border border-[#FF5A1F]/20 flex-shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-white font-medium text-lg">
                  Pricing: included in our account management services at no extra cost. Our services are quote-based.{" "}
                  <Link href="/contact" className="text-[#FF5A1F] hover:underline">
                    Contact us for a proposal.
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            <div className="tmp-card">
              <BarChart3 size={18} className="text-[#FF5A1F]" />
              <p className="mt-3 font-medium text-white">Target Tracking</p>
              <p className="mt-1 text-sm text-zinc-400">Tracks Amazon sales, traffic and advertising figures against monthly targets.</p>
            </div>
            <div className="tmp-card">
              <Lock size={18} className="text-[#FF5A1F]" />
              <p className="mt-3 font-medium text-white">Read-Only Access</p>
              <p className="mt-1 text-sm text-zinc-400">Never modifies listings, prices, or orders.</p>
            </div>
            <div className="tmp-card">
              <ShieldCheck size={18} className="text-[#FF5A1F]" />
              <p className="mt-3 font-medium text-white">Privacy First</p>
              <p className="mt-1 text-sm text-zinc-400">Does not collect shopper personal information.</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary pulse-glow">
              Contact Us for a Proposal <ArrowRight size={16} />
            </Link>
            <button onClick={openAudit} className="btn-outline">
              Book a Free Audit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
