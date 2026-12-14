import React, { useState, useMemo } from 'react';
import MathFormula from './MathFormula';
import { solve2DLinearProgram } from '../utils/lpSolver';
import { 
  X, 
  HelpCircle, 
  Calculator, 
  Layers, 
  TrendingDown, 
  CheckCircle, 
  Activity, 
  Sliders, 
  ChevronRight,
  BookOpen,
  PieChart
} from 'lucide-react';

export default function MathExplanationModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  // Active tab within modal: 'formulation' | 'simplex' | 'interactive' | 'dual'
  const [activeTab, setActiveTab] = useState('formulation');

  // Interactive 2D LP parameters for live professor sandbox
  const [c1, setC1] = useState(280); // Vendor 1 unit cost
  const [c2, setC2] = useState(320); // Vendor 2 unit cost
  const [b1, setB1] = useState(60);  // Paneer/Protein Demand (kg)
  const [b2, setB2] = useState(110); // Carb/Rice Demand (kg)
  const [cap, setCap] = useState(350); // Kitchen Storage Limit (kg)

  // Compute live solution for the interactive sandbox
  const lpResult = useMemo(() => {
    const objective = { c1, c2, type: 'min' };
    const constraints = [
      { a1: 1.2, a2: 0.8, op: '>=', b: b1, label: 'Protein Requirement (Paneer batch)', unit: 'kg' },
      { a1: 0.6, a2: 1.4, op: '>=', b: b2, label: 'Carbohydrate Requirement (Grain batch)', unit: 'kg' },
      { a1: 1.0, a2: 1.0, op: '<=', b: cap, label: 'Cold Storage / Prep Capacity', unit: 'kg' }
    ];
    return solve2DLinearProgram(objective, constraints);
  }, [c1, c2, b1, b2, cap]);

  // Scaled coordinates for SVG visualizer
  const svgWidth = 420;
  const svgHeight = 280;
  const maxAxisVal = 300;

  const toSvgX = (x) => 40 + (Math.min(x, maxAxisVal) / maxAxisVal) * (svgWidth - 60);
  const toSvgY = (y) => (svgHeight - 35) - (Math.min(y, maxAxisVal) / maxAxisVal) * (svgHeight - 55);

  const polygonSvgPoints = useMemo(() => {
    if (!lpResult.vertices || lpResult.vertices.length < 3) return '';
    return lpResult.vertices
      .map(pt => `${toSvgX(pt.x1)},${toSvgY(pt.x2)}`)
      .join(' ');
  }, [lpResult]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto bg-black/80 backdrop-blur-md">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl glass-panel border border-lime-400/25 shadow-2xl overflow-hidden text-emerald-50">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-emerald-500/20 bg-forest-950/70">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-lime-400 flex items-center justify-center text-forest-950 shadow-glow-lime">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                Mathematical Model & Linear Programming Engine
              </h3>
              <p className="text-xs text-emerald-200/70">
                Detailed Operations Research (OR) formulation for college presentations
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-emerald-200/70 hover:text-white hover:bg-forest-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-emerald-500/15 bg-forest-950/50 px-6 gap-2 overflow-x-auto">
          {[
            { id: 'formulation', label: '1. Problem Formulation', icon: BookOpen },
            { id: 'simplex', label: '2. Simplex Tableaux', icon: Layers },
            { id: 'interactive', label: '3. Interactive Feasible Polygon', icon: Sliders },
            { id: 'dual', label: '4. Dual & Shadow Prices', icon: Activity }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-3 px-3 text-xs font-semibold border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-lime-400 text-lime-300 bg-lime-400/5'
                    : 'border-transparent text-emerald-200/60 hover:text-white hover:border-emerald-500/30'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Content Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">

          {/* TAB 1: FORMULATION */}
          {activeTab === 'formulation' && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80">
                <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-400 mb-2">
                  1. Canonical Linear Programming Objective
                </h4>
                <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                  The canteen optimization engine minimizes the total procurement expenditure <MathFormula formula="Z" /> while strictly satisfying the exact ingredient demands generated by confirmed student RSVPs.
                </p>

                <div className="bg-slate-900/90 p-4 rounded-lg border border-slate-700/90 shadow-inner">
                  <MathFormula
                    display
                    formula="\min Z = \sum_{i=1}^{n} c_i \cdot x_i"
                  />
                  <div className="text-center text-xs text-slate-400 font-mono mt-1">
                    Subject to:
                  </div>
                  <MathFormula
                    display
                    formula="\sum_{i=1}^{n} a_{ij} \cdot x_i \ge R_j, \quad \forall j \in \{1, \dots, m\}"
                  />
                  <MathFormula
                    display
                    formula="x_i \ge 0, \quad \forall i \in \{1, \dots, n\}"
                  />
                </div>
              </div>

              {/* Variable Definitions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/70">
                  <div className="text-xs font-bold text-emerald-400 mb-1 flex items-center gap-1">
                    <span className="font-mono bg-emerald-500/10 px-1 rounded">x_i</span> Decision Variables
                  </div>
                  <p className="text-xs text-slate-300">
                    Quantity (in kg) of raw ingredients procured from supplier / wholesale tier <MathFormula formula="i" />.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/70">
                  <div className="text-xs font-bold text-amber-400 mb-1 flex items-center gap-1">
                    <span className="font-mono bg-amber-500/10 px-1 rounded">c_i</span> Cost Vector
                  </div>
                  <p className="text-xs text-slate-300">
                    Net unit price (₹/kg) of ingredient <MathFormula formula="i" /> including wholesale batch discounts and transit fees.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/70">
                  <div className="text-xs font-bold text-teal-400 mb-1 flex items-center gap-1">
                    <span className="font-mono bg-teal-500/10 px-1 rounded">R_j</span> Demand Right-Hand Side
                  </div>
                  <p className="text-xs text-slate-300">
                    Exact total required ingredient weight: <MathFormula formula="R_j = N_{\text{total}} \times w_j" />, where <MathFormula formula="N_{\text{total}} = N_{\text{rsvp}} + N_{\text{buffer}}" />.
                  </p>
                </div>
              </div>

              {/* Food Waste Reduction Differential Equation */}
              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80">
                <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-400 mb-2">
                  2. Food Waste & Cost Savings Derivation
                </h4>
                <div className="space-y-2 text-xs text-slate-300">
                  <p>
                    In traditional fixed-batch institutional catering, the kitchen prepares a rigid baseline of plates <MathFormula formula="N_{\text{baseline}} = 1000" />. When actual turnout is lower, excess cooked food is discarded:
                  </p>
                  <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-700 font-mono text-center">
                    <MathFormula formula="\text{Baseline Waste (kg)} = \max(0, N_{\text{baseline}} - N_{\text{rsvp}}) \times \sum_{k} w_k" />
                  </div>
                  <p>
                    With <b>CanteenIQ</b>, prep quantity dynamically adjusts to <MathFormula formula="N_{\text{total}} = N_{\text{rsvp}} + N_{\text{buffer}}" />, where <MathFormula formula="N_{\text{buffer}} = \alpha \cdot N_{\text{rsvp}}" /> (<MathFormula formula="\alpha \in [0, 0.10]" />).
                  </p>
                  <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-700 font-mono text-center text-emerald-400">
                    <MathFormula formula="\Delta \text{Waste Saved} = \left( N_{\text{baseline}} - [N_{\text{rsvp}} + N_{\text{buffer}}] \right) \times \sum_k w_k" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SIMPLEX TABLEAU */}
          {activeTab === 'simplex' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-400">
                    Simplex Algorithm Execution Steps
                  </h4>
                  <p className="text-xs text-slate-400">
                    Matrix transformations from initial slack variables to the optimal basis vertex
                  </p>
                </div>
                <span className="text-[11px] font-mono bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/20">
                  Gauss-Jordan Pivoting
                </span>
              </div>

              {lpResult.simplexSteps?.map((step) => (
                <div key={step.step} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-emerald-600 text-[11px] flex items-center justify-center font-mono">
                        {step.step}
                      </span>
                      {step.title}
                    </span>
                    {step.step === 3 && (
                      <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded">
                        Optimal Vertex Reached
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mb-3">{step.description}</p>

                  {/* Tableau Matrix */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-mono text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-700 bg-slate-900/80 text-slate-300">
                          {step.headers.map((h, i) => (
                            <th key={i} className="py-2 px-3 font-semibold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {step.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="border-b border-slate-800/70 hover:bg-slate-800/30">
                            {row.map((cell, cIdx) => (
                              <td 
                                key={cIdx} 
                                className={`py-1.5 px-3 ${
                                  cIdx === 0 ? 'font-bold text-emerald-400' : 'text-slate-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                        {/* Z-Row */}
                        <tr className="bg-emerald-950/20 font-bold text-emerald-300">
                          {step.zRow.map((cell, i) => (
                            <td key={i} className="py-2 px-3 border-t border-emerald-500/30">{cell}</td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: INTERACTIVE FEASIBLE REGION GRAPH */}
          {activeTab === 'interactive' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-400">
                    Live 2D Feasible Region & Optimal Vertex Visualizer
                  </h4>
                  <p className="text-xs text-slate-400">
                    Slide parameters to watch the feasible polygon shift and observe the optimal vertex
                  </p>
                </div>
                <div className="text-xs font-mono bg-slate-800 px-3 py-1 rounded-lg border border-slate-700 text-slate-200">
                  Optimal Cost: <span className="text-emerald-400 font-bold">₹{lpResult.optimalValue?.toLocaleString('en-IN') || 'N/A'}</span>
                </div>
              </div>

              {/* Sliders Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-700 text-xs">
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Protein Demand (Paneer) <MathFormula formula="b_1" />:</span>
                    <span className="font-mono text-emerald-400 font-bold">{b1} kg</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="150"
                    value={b1}
                    onChange={(e) => setB1(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Grain Demand (Rice) <MathFormula formula="b_2" />:</span>
                    <span className="font-mono text-emerald-400 font-bold">{b2} kg</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="220"
                    value={b2}
                    onChange={(e) => setB2(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Supplier 1 Price <MathFormula formula="c_1" />:</span>
                    <span className="font-mono text-amber-400 font-bold">₹{c1}/kg</span>
                  </div>
                  <input
                    type="range"
                    min="150"
                    max="450"
                    step="10"
                    value={c1}
                    onChange={(e) => setC1(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* SVG Graphic Feasible Region */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center">
                <svg
                  width={svgWidth}
                  height={svgHeight}
                  className="overflow-visible select-none max-w-full"
                >
                  {/* Grid Lines */}
                  {[50, 100, 150, 200, 250].map(v => (
                    <g key={v}>
                      <line
                        x1={toSvgX(v)}
                        y1={toSvgY(0)}
                        x2={toSvgX(v)}
                        y2={toSvgY(maxAxisVal)}
                        stroke="#334155"
                        strokeDasharray="2,2"
                        strokeWidth="0.7"
                      />
                      <line
                        x1={toSvgX(0)}
                        y1={toSvgY(v)}
                        x2={toSvgX(maxAxisVal)}
                        y2={toSvgY(v)}
                        stroke="#334155"
                        strokeDasharray="2,2"
                        strokeWidth="0.7"
                      />
                      <text x={toSvgX(v)} y={toSvgY(0) + 14} fill="#64748b" fontSize="9" textAnchor="middle" fontFamily="monospace">
                        {v}
                      </text>
                      <text x={toSvgX(0) - 8} y={toSvgY(v) + 3} fill="#64748b" fontSize="9" textAnchor="end" fontFamily="monospace">
                        {v}
                      </text>
                    </g>
                  ))}

                  {/* Axes */}
                  <line
                    x1={toSvgX(0)}
                    y1={toSvgY(0)}
                    x2={toSvgX(maxAxisVal)}
                    y2={toSvgY(0)}
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                  />
                  <line
                    x1={toSvgX(0)}
                    y1={toSvgY(0)}
                    x2={toSvgX(0)}
                    y2={toSvgY(maxAxisVal)}
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                  />
                  <text x={toSvgX(maxAxisVal)} y={toSvgY(0) + 16} fill="#94a3b8" fontSize="10" textAnchor="end" fontWeight="bold">
                    x₁ (Wholesale) →
                  </text>
                  <text x={toSvgX(0) - 10} y={toSvgY(maxAxisVal) - 6} fill="#94a3b8" fontSize="10" textAnchor="start" fontWeight="bold">
                    ↑ x₂ (Farmer Co-op)
                  </text>

                  {/* Feasible Region Polygon */}
                  {polygonSvgPoints && (
                    <polygon
                      points={polygonSvgPoints}
                      fill="rgba(16, 185, 129, 0.22)"
                      stroke="#10b981"
                      strokeWidth="1.5"
                    />
                  )}

                  {/* Optimal Corner Vertex */}
                  {lpResult.optimalPoint && (
                    <g>
                      <circle
                        cx={toSvgX(lpResult.optimalPoint.x1)}
                        cy={toSvgY(lpResult.optimalPoint.x2)}
                        r="6"
                        fill="#f59e0b"
                        stroke="#ffffff"
                        strokeWidth="2"
                        className="animate-pulse"
                      />
                      <rect
                        x={toSvgX(lpResult.optimalPoint.x1) + 10}
                        y={toSvgY(lpResult.optimalPoint.x2) - 20}
                        width="110"
                        height="26"
                        rx="4"
                        fill="#0f172a"
                        stroke="#f59e0b"
                        strokeWidth="1"
                      />
                      <text
                        x={toSvgX(lpResult.optimalPoint.x1) + 16}
                        y={toSvgY(lpResult.optimalPoint.x2) - 4}
                        fill="#fbbf24"
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        Optimal: ({lpResult.optimalPoint.x1}, {lpResult.optimalPoint.x2})
                      </text>
                    </g>
                  )}
                </svg>

                <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 bg-emerald-500/30 border border-emerald-500 rounded"></span>
                    <span>Feasible Space</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 bg-amber-400 rounded-full border border-white"></span>
                    <span>Optimal Simplex Vertex <MathFormula formula="Z^*" /></span>
                  </div>
                </div>
              </div>

              {/* Corner Points Table */}
              <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-700 text-xs">
                <div className="font-semibold text-slate-300 mb-2">Evaluated Feasible Corner Vertices:</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
                  {lpResult.cornerEvaluations?.map((pt, i) => (
                    <div 
                      key={i} 
                      className={`p-2 rounded-lg border ${
                        lpResult.optimalPoint && Math.abs(pt.x1 - lpResult.optimalPoint.x1) < 0.1 && Math.abs(pt.x2 - lpResult.optimalPoint.x2) < 0.1
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-300'
                      }`}
                    >
                      <div>({pt.x1}, {pt.x2})</div>
                      <div className="text-[10px] text-slate-400">Z = ₹{pt.z.toLocaleString('en-IN')}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DUAL FORMULATION & SHADOW PRICES */}
          {activeTab === 'dual' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700">
                <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-400 mb-2">
                  Duality Theory & Economic Shadow Prices
                </h4>
                <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                  Every Linear Program has a corresponding <b>Dual Problem</b>. In canteen management, the dual variables <MathFormula formula="y_j" /> represent the <b>marginal shadow cost</b> — how much the total procurement bill changes per unit change in meal recipe requirement.
                </p>

                <div className="bg-slate-900 p-4 rounded-lg border border-slate-700/80 shadow-inner">
                  <div className="text-xs font-semibold text-slate-400 font-mono mb-1 text-center">
                    Dual Formulation:
                  </div>
                  <MathFormula
                    display
                    formula="\max W = \sum_{j=1}^{m} R_j \cdot y_j \quad \text{subject to} \quad \sum_{j=1}^{m} a_{ji} \cdot y_j \le c_i, \quad y_j \ge 0"
                  />
                  <div className="text-center text-xs text-emerald-400 font-mono mt-2">
                    Strong Duality Theorem: <MathFormula formula="\min Z^* = \max W^*" />
                  </div>
                </div>
              </div>

              {/* Live Shadow Prices Table */}
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700">
                <h5 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  Calculated Shadow Prices (Marginal Sensitivities)
                </h5>

                <div className="space-y-2">
                  {lpResult.shadowPrices?.map((sp, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                      <div>
                        <div className="font-semibold text-slate-200">{sp.constraint}</div>
                        <div className="text-[10px] text-slate-400">Marginal cost per +1 unit demand</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono font-bold text-emerald-400">
                          ₹{sp.shadowPrice} {sp.unit}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {sp.shadowPrice === 0 ? 'Non-binding (Surplus available)' : 'Binding Constraint'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-emerald-500/20 bg-forest-950/70 flex items-center justify-between">
          <span className="text-xs text-emerald-200/70">
            Formulation strictly compliant with standard Simplex OR theory.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-lime-400 to-emerald-400 text-forest-950 hover:brightness-110 transition-all"
          >
            Close Math View
          </button>
        </div>

      </div>
    </div>
  );
}
