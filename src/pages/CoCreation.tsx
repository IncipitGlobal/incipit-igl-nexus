import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CoCreationSearch from "@/components/co-creation/CoCreationSearch";
import TendersList from "@/components/co-creation/TendersList";
import SubmitOpportunityForm from "@/components/co-creation/SubmitOpportunityForm";
import { useToast } from "@/hooks/use-toast";

const stats = [
  ["Open briefs", "28"],
  ["Prize & budget pool", "$1.45M"],
  ["Participating brands", "64"],
  ["Countries", "19"],
];

const CoCreation = () => {
  const [showForm, setShowForm] = useState(false);
  const [params] = useSearchParams();
  const { toast } = useToast();

  const onSuccess = () => {
    setShowForm(false);
    toast({ title: "Opportunity submitted", description: "Your brief has been sent for review." });
  };

  return (
    <div className="lm-page min-h-screen flex flex-col font-lm">
      <Navbar />
      <main className="flex-grow pt-28">
        <section className="container mx-auto px-4 md:px-6 pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="lm-eyebrow">Co-Creation Exchange</p>
              <h1 className="font-display text-5xl md:text-6xl text-lm-ink mt-3 leading-[1.05] max-w-3xl">
                Tenders, contests & <em className="text-lm-accent">co-branding deals.</em>
              </h1>
              <p className="text-lg text-lm-body mt-4 max-w-2xl">
                Answer briefs from brands, museums and studios — and turn your IP into paid collaborations worldwide.
              </p>
            </div>
            <button onClick={() => setShowForm(true)} className="lm-btn self-start lg:self-auto"><Plus className="h-4 w-4" />Launch a brief</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {stats.map(([l, v]) => (
              <div key={l} className="lm-glass rounded-2xl px-4 py-3">
                <div className="text-2xl font-semibold text-lm-ink">{v}</div>
                <div className="text-xs text-lm-body">{l}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 md:px-6">
          <div className="lm-glass rounded-3xl p-4 md:p-6">
            <CoCreationSearch
              initialType={params.get("type") || ""}
              initialCountry={params.get("country") || ""}
              initialCategory={params.get("category") || ""}
              initialPrize={params.get("prize") || ""}
            />
          </div>
        </section>

        <section className="container mx-auto px-4 md:px-6 py-10">
          <TendersList
            typeFilter={params.get("type") || ""}
            countryFilter={params.get("country") || ""}
            categoryFilter={params.get("category") || ""}
            prizeFilter={params.get("prize") || ""}
          />
        </section>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-lm-ink/30 backdrop-blur-sm" onClick={() => setShowForm(false)}>
            <div className="bg-background rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-lm-line" onClick={(e) => e.stopPropagation()}>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-display text-3xl text-lm-ink">Launch a co-creation brief</h2>
                  <button aria-label="Close" onClick={() => setShowForm(false)} className="h-9 w-9 grid place-items-center rounded-full hover:bg-lm-canvas text-lm-body"><X className="h-4 w-4" /></button>
                </div>
                <SubmitOpportunityForm onSuccess={onSuccess} onCancel={() => setShowForm(false)} />
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CoCreation;
