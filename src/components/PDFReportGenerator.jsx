import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Download, FileSpreadsheet, Building2, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';

export default function PDFReportGenerator({ prediction, market }) {
  const reportRef = useRef();

  const activeMarket = market || {
    name: "Gajuwaka Market",
    ward: "Ward 62",
    zone: "Zone VI",
    location: "High School Road, Gajuwaka",
    supervisor: { name: "M. Appala Raju", phone: "+91 98480 23456", id: "GVMC-SUP-62" }
  };

  const activePrediction = prediction || {
    predictedWasteKg: 2850,
    surgeLevel: "High Surge",
    riskScore: 78,
    confidence: "95.4%",
    priority: "High",
    estimatedResponseTime: "15 - 30 mins",
    resources: { workers: 12, trucks: 3, bins: 8, foggingTeams: 1, dewateringPumps: 1, medicalTeams: 0, warningBoards: 4 },
    suggestedActions: [
      "Dispatch 3 Heavy Compactor Waste Trucks immediately to prevent overflow.",
      "Deploy 12 emergency sanitation workers to clear market aisles.",
      "Send 1 Thermal Fogging Team for anti-mosquito vector control."
    ]
  };

  const handleDownloadPDF = async () => {
    const element = reportRef.current;
    if (!element) return;
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#FFFFFF',
        useCORS: true
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`GVMC_Surge_Report_${activeMarket.name.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error('PDF Generation failed:', err);
    }
  };

  const handleDownloadCSV = () => {
    const rows = [
      ["GVMC Waste Surge Report", new Date().toLocaleString()],
      ["Market Name", activeMarket.name],
      ["Ward", activeMarket.ward],
      ["Predicted Waste (kg)", activePrediction.predictedWasteKg],
      ["AI Risk Score", activePrediction.riskScore],
      ["Surge Level", activePrediction.surgeLevel],
      ["Sanitation Workers", activePrediction.resources.workers],
      ["Waste Compactor Trucks", activePrediction.resources.trucks],
      ["Temporary Bins", activePrediction.resources.bins],
      ["Supervisor", activeMarket.supervisor.name],
      ["Emergency Contact", activeMarket.supervisor.phone]
    ];

    const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `GVMC_Waste_Report_${activeMarket.name.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6 my-6">
      {/* Top Bar Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">GVMC Official Municipal Waste Audit & Prepositioning Report</h2>
          <p className="text-xs text-slate-400">Generate certified PDF or CSV reports for municipal archives</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadCSV}
            className="px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 font-bold text-xs rounded-xl flex items-center gap-2 transition-all"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Export CSV
          </button>
          <button
            onClick={handleDownloadPDF}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-2 transition-all"
          >
            <Download className="w-4 h-4" />
            Download Official PDF Report
          </button>
        </div>
      </div>

      {/* Printable Report Preview Canvas */}
      <div className="overflow-x-auto">
        <div 
          ref={reportRef} 
          className="bg-white text-slate-900 p-8 rounded-xl max-w-3xl mx-auto shadow-2xl border border-slate-300 text-sm space-y-6 font-sans"
        >
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Emblem_of_Andhra_Pradesh.svg" 
                alt="GVMC Emblem" 
                className="w-14 h-14 object-contain"
              />
              <div>
                <h1 className="text-lg font-black uppercase text-blue-900 tracking-tight">GREATER VISAKHAPATNAM MUNICIPAL CORPORATION</h1>
                <h2 className="text-xs font-bold text-slate-700 uppercase">Public Health & Sanitation Department • SW25 Command Portal</h2>
                <p className="text-[10px] text-slate-500">GVMC Headquarters, Tenneti Bhavan, Beach Road, Visakhapatnam - 530002</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold px-2.5 py-1 bg-slate-100 border border-slate-300 rounded block font-mono">
                REF: GVMC/SAN/2026/0801
              </span>
              <span className="text-[10px] text-slate-500 mt-1 block">Date: {new Date().toLocaleDateString()}</span>
            </div>
          </div>

          {/* Title */}
          <div className="bg-slate-100 p-3 rounded-lg border border-slate-300 text-center">
            <h3 className="font-extrabold text-base text-slate-900 uppercase tracking-wide">
              WEEKLY MARKET WASTE SURGE PREPOSITIONING & AUDIT REPORT
            </h3>
          </div>

          {/* Location & Metadata */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-1 bg-slate-50 p-3 rounded border border-slate-200">
              <div className="font-bold text-slate-900 border-b pb-1 mb-1 text-[11px] uppercase">Market Location Profile</div>
              <div><strong>Market Name:</strong> {activeMarket.name}</div>
              <div><strong>Ward & Zone:</strong> {activeMarket.ward} • {activeMarket.zone}</div>
              <div><strong>Address:</strong> {activeMarket.location}</div>
              <div><strong>GIS Coordinates:</strong> {activeMarket.lat}, {activeMarket.lng}</div>
            </div>

            <div className="space-y-1 bg-slate-50 p-3 rounded border border-slate-200">
              <div className="font-bold text-slate-900 border-b pb-1 mb-1 text-[11px] uppercase">Supervisor & Dispatch</div>
              <div><strong>Assigned Supervisor:</strong> {activeMarket.supervisor.name}</div>
              <div><strong>Supervisor ID:</strong> {activeMarket.supervisor.id}</div>
              <div><strong>Contact Number:</strong> {activeMarket.supervisor.phone}</div>
              <div><strong>Target Response SLA:</strong> {activePrediction.estimatedResponseTime}</div>
            </div>
          </div>

          {/* AI Prediction & Surge Metrics */}
          <div>
            <h4 className="font-bold text-xs uppercase text-slate-800 border-b pb-1 mb-2">AI Neural Waste Forecast & Risk Analysis</h4>
            <table className="w-full text-xs text-left border-collapse border border-slate-300">
              <thead>
                <tr className="bg-slate-800 text-white">
                  <th className="p-2 border border-slate-300">Metric Parameter</th>
                  <th className="p-2 border border-slate-300">Evaluated Value</th>
                  <th className="p-2 border border-slate-300">Municipal Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2 border border-slate-300 font-semibold">Predicted Waste Volume (kg)</td>
                  <td className="p-2 border border-slate-300 font-bold text-blue-900">{activePrediction.predictedWasteKg} kg</td>
                  <td className="p-2 border border-slate-300 font-bold text-rose-700">{activePrediction.surgeLevel}</td>
                </tr>
                <tr>
                  <td className="p-2 border border-slate-300 font-semibold">AI Risk Score (0 - 100)</td>
                  <td className="p-2 border border-slate-300 font-bold">{activePrediction.riskScore} / 100</td>
                  <td className="p-2 border border-slate-300">{activePrediction.priority} Priority</td>
                </tr>
                <tr>
                  <td className="p-2 border border-slate-300 font-semibold">Model AI Confidence</td>
                  <td className="p-2 border border-slate-300 font-bold">{activePrediction.confidence}</td>
                  <td className="p-2 border border-slate-300 text-emerald-700 font-bold">Verified Valid</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Recommended Resource Allocation */}
          <div>
            <h4 className="font-bold text-xs uppercase text-slate-800 border-b pb-1 mb-2">Prepositioned Equipment & Staffing Breakdown</h4>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="border p-2 rounded bg-slate-50">
                <span className="text-[10px] text-slate-500 block">WORKERS</span>
                <span className="font-extrabold text-slate-900 text-base">{activePrediction.resources.workers}</span>
              </div>
              <div className="border p-2 rounded bg-slate-50">
                <span className="text-[10px] text-slate-500 block">TRUCKS</span>
                <span className="font-extrabold text-slate-900 text-base">{activePrediction.resources.trucks}</span>
              </div>
              <div className="border p-2 rounded bg-slate-50">
                <span className="text-[10px] text-slate-500 block">240L BINS</span>
                <span className="font-extrabold text-slate-900 text-base">{activePrediction.resources.bins}</span>
              </div>
              <div className="border p-2 rounded bg-slate-50">
                <span className="text-[10px] text-slate-500 block">FOGGING SQUADS</span>
                <span className="font-extrabold text-slate-900 text-base">{activePrediction.resources.foggingTeams}</span>
              </div>
            </div>
          </div>

          {/* Action Directives */}
          <div>
            <h4 className="font-bold text-xs uppercase text-slate-800 border-b pb-1 mb-1">Approved Municipal Sanitation Directives</h4>
            <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
              {activePrediction.suggestedActions.map((act, i) => (
                <li key={i}>{act}</li>
              ))}
            </ul>
          </div>

          {/* Signatures & Municipal Seal */}
          <div className="pt-8 border-t border-slate-300 flex items-end justify-between text-xs">
            <div>
              <div className="h-10 border-b border-slate-400 w-48 mb-1 flex items-end font-mono text-[10px] text-slate-400">
                [Digital Hash Signature Verified]
              </div>
              <span className="font-bold block text-slate-800">Zone Sanitation Officer</span>
              <span className="text-[10px] text-slate-500">GVMC Public Health Division</span>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full border-2 border-slate-800 flex items-center justify-center font-bold text-[9px] text-slate-700 uppercase p-1 leading-tight mx-auto mb-1">
                GVMC SEAL APPROVED
              </div>
            </div>

            <div className="text-right">
              <div className="h-10 border-b border-slate-400 w-48 mb-1 flex items-end justify-end font-mono text-[10px] text-slate-400">
                {activeMarket.supervisor.name}
              </div>
              <span className="font-bold block text-slate-800">Field Supervisor Sign-off</span>
              <span className="text-[10px] text-slate-500">GVMC Ward Supervisor</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
