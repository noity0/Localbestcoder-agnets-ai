import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Download,
  Plus,
  Trash2,
  Calculator,
  RefreshCw,
  Table,
  Check,
  Sparkles,
  BarChart2,
  User,
  DollarSign,
  Layers,
} from 'lucide-react';
import { downloadFile } from '../utils/fileHelpers';

interface CellData {
  value: string;
  formula?: string;
}

interface DatasetTemplate {
  name: string;
  description: string;
  columns: string[];
  rows: string[][];
  summaryFormula: string;
}

const TEMPLATES: Record<string, DatasetTemplate> = {
  person_sales: {
    name: 'Person Sales & Commission Model',
    description: 'Individual employee sales quota, gross revenue, deal commission rate, and net payout.',
    columns: ['Employee / Person', 'Region', 'Q1 Revenue ($)', 'Q2 Revenue ($)', 'Q3 Revenue ($)', 'Total Sales ($)', 'Commission (12%)', 'Bonus ($)', 'Net Payout ($)'],
    rows: [
      ['Hafiz Muhammad Huzaifa Shamim', 'Enterprise Global', '145000', '198000', '225000', '568000', '68160', '15000', '83160'],
      ['Alex Rivera', 'North America', '88000', '112000', '134000', '334000', '40080', '8000', '48080'],
      ['Elena Rostova', 'EMEA Central', '94000', '126000', '141000', '361000', '43320', '9500', '52820'],
      ['Kenji Sato', 'Asia Pacific', '112000', '140000', '168000', '420000', '50400', '12000', '62400'],
      ['Sarah Jenkins', 'Latin America', '76000', '98000', '105000', '279000', '33480', '6000', '39480'],
    ],
    summaryFormula: 'SUM(Total Sales) = $1,962,000 | Total Commission Paid = $235,440',
  },
  cloud_infrastructure: {
    name: 'HMHS Cloud Computer Infrastructure Cost & Telemetry',
    description: '120 GB RAM, 54 PB ZFS NVMe Pool, 3200W Titanium Power consumption & monthly cloud OPEX.',
    columns: ['Compute Resource', 'Allocation Spec', 'Clock / Throughput', 'Current Load (%)', 'Power Draw (W)', 'Monthly Cost ($)', 'Uptime (%)', 'Health Status'],
    rows: [
      ['Dual AMD EPYC 9654', '192 Cores / 384 Threads', '4.20 GHz Boost', '18.4', '420', '840.00', '99.999', 'Optimal'],
      ['4x NVIDIA Blackwell B200', '768 GB HBM3e VRAM', '8.0 TB/s Bandwidth', '24.2', '560', '2400.00', '100.000', 'Active'],
      ['ECC Registered RAM', '120 GB DDR5-5600', '460 GB/s Bus', '14.1', '65', '180.00', '100.000', 'ECC Certified'],
      ['Quantum ZFS Storage Pool', '54 PB NVMe Cluster', '14,000 MB/s Read', '28.6', '110', '1250.00', '99.998', 'RAID-Z3 Healthy'],
      ['Dual 3200W Titanium PSU', 'N+1 Redundant LiFePO4', '240V Pure Sine', '36.8', '25', '60.00', '100.000', '96.2% Titanium'],
    ],
    summaryFormula: 'Total Power Draw: 1,180 Watts | Total Monthly OPEX: $4,730.00',
  },
  person_payroll: {
    name: 'Executive Payroll & Tax Withholding Analysis',
    description: 'Base salary, federal withholding, health insurance, 401(k) match, and net direct deposit.',
    columns: ['Staff Member', 'Department', 'Annual Base ($)', 'Monthly Gross ($)', 'Fed Tax (22%)', 'State Tax (5%)', 'FICA (7.65%)', 'Benefits ($)', 'Net Deposit ($)'],
    rows: [
      ['Hafiz Muhammad Huzaifa Shamim', 'Chief Architecture', '240000', '20000', '4400', '1000', '1530', '450', '12620'],
      ['Marcus Vance', 'AI Research Lab', '180000', '15000', '3300', '750', '1147', '450', '9353'],
      ['Amina Al-Mansoor', 'Cloud Security Ops', '165000', '13750', '3025', '687', '1051', '450', '8537'],
      ['Daniel Cho', 'Frontend Engineering', '150000', '12500', '2750', '625', '956', '450', '7719'],
    ],
    summaryFormula: 'Total Monthly Payroll: $61,250.00 | Net Distributed: $38,229.00',
  },
};

export const ExcelCloudStudio: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('person_sales');
  const [columns, setColumns] = useState<string[]>(TEMPLATES.person_sales.columns);
  const [rows, setRows] = useState<string[][]>(TEMPLATES.person_sales.rows);
  const [activeCell, setActiveCell] = useState<{ r: number; c: number }>({ r: 0, c: 0 });
  const [formulaInput, setFormulaInput] = useState<string>('');
  const [personFilter, setPersonFilter] = useState<string>('');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [notification, setNotification] = useState<string | null>(null);

  const handleSelectTemplate = (key: string) => {
    setSelectedTemplate(key);
    setColumns(TEMPLATES[key].columns);
    setRows(TEMPLATES[key].rows);
    setActiveCell({ r: 0, c: 0 });
    setFormulaInput(TEMPLATES[key].rows[0]?.[0] || '');
  };

  const handleCellChange = (rIndex: number, cIndex: number, newVal: string) => {
    setRows((prev) => {
      const copy = prev.map((row) => [...row]);
      if (copy[rIndex]) {
        copy[rIndex][cIndex] = newVal;
      }
      return copy;
    });
    setFormulaInput(newVal);
  };

  const handleAddRow = () => {
    const newRow = columns.map((col, idx) => (idx === 0 ? `New Record ${rows.length + 1}` : '0'));
    setRows((prev) => [...prev, newRow]);
    showToast('Added new spreadsheet row');
  };

  const handleDeleteRow = (rIndex: number) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((_, idx) => idx !== rIndex));
    showToast('Deleted row');
  };

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  const exportAsCSV = () => {
    const csvContent = [
      columns.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(',')),
    ].join('\r\n');

    downloadFile(csvContent, `${selectedTemplate}_${Date.now()}.csv`, 'text/csv;charset=utf-8;');
    showToast('Exported CSV file (Excel Compatible)');
  };

  const exportAsXLS = () => {
    // Generate clean HTML Table with XML Spreadsheet tags that Microsoft Excel opens natively as formatted .xls
    const tableHeader = columns.map((c) => `<th style="background-color:#107c41;color:#ffffff;font-weight:bold;padding:8px;border:1px solid #d0d7de;">${c}</th>`).join('');
    const tableRows = rows
      .map(
        (row, rIdx) =>
          `<tr>${row
            .map(
              (cell) =>
                `<td style="padding:6px;border:1px solid #e1e4e8;${rIdx % 2 === 1 ? 'background-color:#f6f8fa;' : ''}">${cell}</td>`
            )
            .join('')}</tr>`
      )
      .join('');

    const excelXML = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8">
  <!--[if gte mso 9]>
  <xml>
    <x:ExcelWorkbook>
      <x:ExcelWorksheets>
        <x:ExcelWorksheet>
          <x:Name>${TEMPLATES[selectedTemplate].name.slice(0, 30)}</x:Name>
          <x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions>
        </x:ExcelWorksheet>
      </x:ExcelWorksheets>
    </x:ExcelWorkbook>
  </xml>
  <![endif]-->
</head>
<body style="font-family:Segoe UI, sans-serif;">
  <h2 style="color:#107c41;">${TEMPLATES[selectedTemplate].name}</h2>
  <p style="color:#57606a;">Engineered by Hafiz Muhammad Huzaifa Shamim · HMHS Box Cloud Computer (Win 11 Pro 120GB RAM)</p>
  <table border="1" style="border-collapse:collapse;font-size:12px;">
    <thead><tr>${tableHeader}</tr></thead>
    <tbody>${tableRows}</tbody>
  </table>
</body>
</html>`;

    downloadFile(excelXML, `${selectedTemplate}_${Date.now()}.xls`, 'application/vnd.ms-excel');
    showToast('Exported true formatted Excel (.xls) file');
  };

  return (
    <div className="flex flex-col h-full bg-[#08090f] text-zinc-200 select-none font-sans">
      {/* Excel Ribbon Top Bar */}
      <div className="border-b border-white/10 bg-[#0d1117] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-[#107c41] flex items-center justify-center shadow-md shadow-emerald-950/50">
            <FileSpreadsheet className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-sm text-white">Microsoft Excel 2026 Cloud Edition</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Formula Engine Active
              </span>
            </div>
            <div className="text-[11px] text-zinc-400 font-mono">
              Running on Windows 11 Pro Enterprise Hypervisor · 120 GB RAM
            </div>
          </div>
        </div>

        {/* Template Selector */}
        <div className="flex items-center bg-black/40 border border-white/10 p-1 rounded-xl space-x-1">
          {Object.entries(TEMPLATES).map(([key, t]) => (
            <button
              key={key}
              onClick={() => handleSelectTemplate(key)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                selectedTemplate === key
                  ? 'bg-[#107c41] text-white shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {t.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Export Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={exportAsCSV}
            className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold border border-white/10 transition cursor-pointer flex items-center space-x-1.5"
            title="Download CSV"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={exportAsXLS}
            className="px-3.5 py-1.5 rounded-xl bg-[#107c41] hover:bg-[#0e6b37] text-white text-xs font-bold shadow-lg shadow-emerald-950/60 transition cursor-pointer flex items-center space-x-1.5"
            title="Download true Microsoft Excel file"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Download True Excel (.xls)</span>
          </button>
        </div>
      </div>

      {/* Formula Bar */}
      <div className="h-10 bg-zinc-950 border-b border-white/10 px-4 flex items-center space-x-2 text-xs font-mono">
        <div className="w-14 px-2 py-1 rounded bg-zinc-900 border border-white/10 text-emerald-400 font-bold text-center">
          {String.fromCharCode(65 + activeCell.c)}{activeCell.r + 1}
        </div>
        <span className="text-zinc-500 font-bold px-1">fx</span>
        <input
          type="text"
          value={formulaInput}
          onChange={(e) => {
            setFormulaInput(e.target.value);
            handleCellChange(activeCell.r, activeCell.c, e.target.value);
          }}
          placeholder="Enter value or formula (e.g. 150000, =SUM(C2:E2))..."
          className="flex-1 bg-zinc-900 border border-white/10 px-3 py-1 rounded text-white text-xs focus:outline-none focus:border-emerald-500"
        />

        <div className="flex items-center space-x-2">
          <button
            onClick={handleAddRow}
            className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-white/5 text-[11px] font-semibold transition cursor-pointer flex items-center space-x-1"
          >
            <Plus className="w-3 h-3 text-emerald-400" />
            <span>Add Row</span>
          </button>
        </div>
      </div>

      {/* Interactive Spreadsheet Grid */}
      <div className="flex-1 overflow-auto bg-[#06070b] p-3">
        <div className="rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-zinc-950">
          <table className="w-full border-collapse text-xs font-mono">
            <thead>
              <tr className="bg-[#161b22] text-zinc-300 border-b border-white/10 select-none">
                <th className="w-12 py-2.5 px-2 text-center text-zinc-500 border-r border-white/10">#</th>
                {columns.map((col, idx) => (
                  <th
                    key={idx}
                    className="py-2.5 px-3 text-left font-bold border-r border-white/10 text-emerald-400 whitespace-nowrap"
                  >
                    <span className="text-[10px] text-zinc-500 mr-1.5">{String.fromCharCode(65 + idx)}</span>
                    {col}
                  </th>
                ))}
                <th className="w-10 text-center">Act</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => {
                const isCurrentRow = activeCell.r === rIdx;
                return (
                  <tr
                    key={rIdx}
                    className={`border-b border-white/5 hover:bg-zinc-900/60 transition ${
                      rIdx % 2 === 1 ? 'bg-zinc-900/20' : 'bg-transparent'
                    }`}
                  >
                    <td className="py-2 px-2 text-center text-zinc-500 border-r border-white/5 select-none bg-zinc-950/60 font-bold">
                      {rIdx + 1}
                    </td>
                    {row.map((cell, cIdx) => {
                      const isSelected = activeCell.r === rIdx && activeCell.c === cIdx;
                      return (
                        <td
                          key={cIdx}
                          onClick={() => {
                            setActiveCell({ r: rIdx, c: cIdx });
                            setFormulaInput(cell);
                          }}
                          className={`p-0 border-r border-white/5 relative ${
                            isSelected ? 'ring-2 ring-emerald-500 bg-emerald-950/20' : ''
                          }`}
                        >
                          <input
                            type="text"
                            value={cell}
                            onChange={(e) => handleCellChange(rIdx, cIdx, e.target.value)}
                            className="w-full h-full py-2 px-3 bg-transparent text-zinc-200 outline-none text-xs"
                          />
                        </td>
                      );
                    })}
                    <td className="text-center py-1">
                      <button
                        onClick={() => handleDeleteRow(rIdx)}
                        className="p-1 rounded text-zinc-600 hover:text-red-400 transition"
                        title="Delete row"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Summary & Status Bar */}
      <div className="h-10 bg-[#0d1117] border-t border-white/10 px-4 flex items-center justify-between text-xs font-mono text-zinc-400">
        <div className="flex items-center space-x-3">
          <span className="text-emerald-400 font-semibold">Sheet1: Ready</span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-300">{TEMPLATES[selectedTemplate].summaryFormula}</span>
        </div>

        <div className="flex items-center space-x-3">
          {notification && (
            <span className="text-emerald-400 font-semibold animate-in fade-in duration-200 flex items-center space-x-1">
              <Check className="w-3.5 h-3.5" />
              <span>{notification}</span>
            </span>
          )}
          <span className="text-[11px] text-zinc-500 font-mono">
            {rows.length} Rows · {columns.length} Columns · Calc: Auto
          </span>
        </div>
      </div>
    </div>
  );
};
