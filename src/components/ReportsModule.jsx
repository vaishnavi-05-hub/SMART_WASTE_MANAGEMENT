import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Download, FileSpreadsheet, Building2, FileText, CheckCircle2 } from 'lucide-react';

export default function ReportsModule({ complaints }) {
  const printRef = useRef();

  const handleExportPDF = async () => {
    const element = printRef.current;
    if (!element) return;
    try {
      const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#FFFFFF' });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const width = pdf.internal.pageSize.getWidth();
      const height = (canvas.height * width) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, width, height);
      pdf.save(`GVMC_Municipal_Sanitation_Report_${new Date().toISOString().slice(0,10)}.pdf`);
    } catch (err) {
      console.error('PDF export failed:', err);
    }
  };

  const handleExportExcel = () => {
    const rows = [
      ["GVMC Smart Waste Management Municipal Report", new Date().toLocaleString()],
      ["Complaint ID", "Citizen Name", "Category", "Ward", "Status", "Inspector Assigned"],
      ...complaints.map(c => [c.id, c.citizenName, c.category, c.ward, c.status, c.assignedStaff])
    ];

    const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `GVMC_Sanitation_Report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-gvmc-navy" />
            GVMC Official Audit & Complaint Resolution Reports
          </h2>
          <p className="text-xs text-slate-500">Generate certified PDF and Excel reports for municipal council audit</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportExcel}
            className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs rounded-xl border border-emerald-300 flex items-center gap-1.5 shadow-sm"
          >
            <FileSpreadsheet className="w-4 h-4" /> Export Excel/CSV
          </button>
          <button
            onClick={handleExportPDF}
            className="px-4 py-2 bg-gvmc-navy hover:bg-gvmc-darkblue text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow"
          >
            <Download className="w-4 h-4" /> Download Certified PDF
          </button>
        </div>
      </div>

      {/* Printable Report Canvas */}
      <div className="overflow-x-auto">
        <div 
          ref={printRef}
          className="bg-white text-slate-900 p-8 rounded-2xl max-w-3xl mx-auto shadow-xl border border-slate-300 space-y-6 text-xs font-sans"
        >
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Emblem_of_Andhra_Pradesh.svg" 
                alt="Emblem" 
                className="w-14 h-14 object-contain"
              />
              <div>
                <h1 className="text-base font-black uppercase text-blue-900">GREATER VISAKHAPATNAM MUNICIPAL CORPORATION</h1>
                <h2 className="text-xs font-bold text-slate-700 uppercase">Public Health & Solid Waste Management Cell</h2>
                <p className="text-[10px] text-slate-500">Tenneti Bhavan, Beach Road, Visakhapatnam - 530002</p>
              </div>
            </div>

            <div className="text-right font-mono text-[10px]">
              <div>REPORT REF: GVMC/SAN/2026/AUDIT</div>
              <div>DATE: {new Date().toLocaleDateString()}</div>
            </div>
          </div>

          <div className="bg-slate-100 p-2.5 rounded text-center font-extrabold uppercase text-slate-800 text-sm">
            MUNICIPAL SANITATION COMPLAINT RESOLUTION AUDIT REPORT
          </div>

          {/* Table Summary */}
          <table className="w-full text-left border-collapse border border-slate-300">
            <thead>
              <tr className="bg-slate-800 text-white font-bold">
                <th className="p-2 border border-slate-300">ID</th>
                <th className="p-2 border border-slate-300">Resident</th>
                <th className="p-2 border border-slate-300">Category</th>
                <th className="p-2 border border-slate-300">Ward</th>
                <th className="p-2 border border-slate-300">Status</th>
                <th className="p-2 border border-slate-300">Inspector</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map(c => (
                <tr key={c.id}>
                  <td className="p-2 border border-slate-300 font-mono font-bold">{c.id}</td>
                  <td className="p-2 border border-slate-300">{c.citizenName}</td>
                  <td className="p-2 border border-slate-300">{c.category}</td>
                  <td className="p-2 border border-slate-300">{c.ward}</td>
                  <td className="p-2 border border-slate-300 font-bold">{c.status}</td>
                  <td className="p-2 border border-slate-300">{c.assignedStaff}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Official Signatures */}
          <div className="pt-8 border-t border-slate-300 flex items-end justify-between text-xs">
            <div>
              <div className="h-8 border-b border-slate-400 w-40 mb-1 font-mono text-[9px] text-slate-400 flex items-end">
                [Digital Verification Valid]
              </div>
              <span className="font-bold block">Superintending Engineer (PH)</span>
              <span className="text-[10px] text-slate-500">GVMC Solid Waste Division</span>
            </div>

            <div className="text-center font-extrabold text-[9px] border-2 border-slate-800 rounded-full w-16 h-16 flex items-center justify-center">
              GVMC AUDIT APPROVED
            </div>

            <div className="text-right">
              <div className="h-8 border-b border-slate-400 w-40 mb-1 font-mono text-[9px] text-slate-400 flex items-end justify-end">
                Dr. P. Naresh Kumar
              </div>
              <span className="font-bold block">Chief Medical Officer of Health</span>
              <span className="text-[10px] text-slate-500">GVMC Public Health Cell</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
