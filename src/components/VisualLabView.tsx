import React, {useMemo, useState} from 'react';
import {RotateCcw} from 'lucide-react';
import {Language, VisualToolId} from '../types';
import {tLoc, UI_COPY} from '../data/i18n';
import {MathText} from './MathText';

interface VisualLabViewProps {
  language: Language;
  initialTool: VisualToolId;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export const VisualLabView: React.FC<VisualLabViewProps> = ({language, initialTool}) => {
  const [tool, setTool] = useState<VisualToolId>(initialTool);

  // 1. Fraction Pizza State
  const [denominator, setDenominator] = useState(8);
  const [numerator, setNumerator] = useState(3);

  // 2. Number Line State
  const [startNum, setStartNum] = useState(-3);
  const [jumpDelta, setJumpDelta] = useState(7);

  // 3. Graph Plotter State
  const [graphType, setGraphType] = useState<'linear' | 'quadratic' | 'sine'>('quadratic');
  const [paramA, setParamA] = useState(1);
  const [paramB, setParamB] = useState(0);
  const [paramC, setParamC] = useState(-2);

  // 4. Geometry Explorer State
  const [angleDeg, setAngleDeg] = useState(60);
  const [sideA, setSideA] = useState(3);
  const [sideB, setSideB] = useState(4);

  const safeNum = Math.min(numerator, denominator);
  const fracGcd = gcd(safeNum, denominator);
  const simpNum = safeNum / fracGcd;
  const simpDen = denominator / fracGcd;
  const percent = Math.round((safeNum / denominator) * 100);

  const endNum = startNum + jumpDelta;

  const angleCategory = useMemo(() => {
    if (angleDeg < 90)
      return language === 'hi' ? 'न्यून कोण (Acute Angle)' : 'Acute Angle (< 90°)';
    if (angleDeg === 90)
      return language === 'hi' ? 'समकोण (Right Angle)' : 'Right Angle (= 90°)';
    if (angleDeg < 180)
      return language === 'hi' ? 'अधिक कोण (Obtuse Angle)' : 'Obtuse Angle (90°–180°)';
    return language === 'hi' ? 'ऋजु कोण (Straight Angle)' : 'Straight Angle (= 180°)';
  }, [angleDeg, language]);

  const hypC = Math.sqrt(sideA * sideA + sideB * sideB);

  // Generate SVG path for Graph Plotter
  const graphPath = useMemo(() => {
    const pts: string[] = [];
    const width = 440;
    const height = 300;
    const cx = width / 2;
    const cy = height / 2;
    const scale = 28; // 28px per unit

    for (let px = 0; px <= width; px += 3) {
      const x = (px - cx) / scale;
      let y = 0;
      if (graphType === 'linear') {
        y = paramA * x + paramC;
      } else if (graphType === 'quadratic') {
        y = paramA * 0.5 * x * x + paramB * x + paramC;
      } else {
        y = paramA * Math.sin((paramB || 1) * x) + paramC * 0.5;
      }
      const py = cy - y * scale;
      if (py >= -60 && py <= height + 60) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
      }
    }
    return pts.join(' ');
  }, [graphType, paramA, paramB, paramC]);

  const tabs: Array<{id: VisualToolId; label: string}> = [
    {
      id: 'fraction_pizza',
      label:
        language === 'hi'
          ? 'भिन्न पिज़्ज़ा'
          : language === 'hinglish'
            ? 'Fraction Pizza'
            : 'Fraction Pizza',
    },
    {
      id: 'number_line',
      label:
        language === 'hi'
          ? 'संख्या रेखा'
          : language === 'hinglish'
            ? 'Number Line'
            : 'Number Line',
    },
    {
      id: 'graph_plotter',
      label:
        language === 'hi'
          ? 'ग्राफ प्लॉटर'
          : language === 'hinglish'
            ? 'Graph Plotter'
            : 'Graph Plotter',
    },
    {
      id: 'geometry_angles',
      label:
        language === 'hi'
          ? 'ज्यामिति व कोण'
          : language === 'hinglish'
            ? 'Geometry & Angles'
            : 'Geometry & Angles',
    },
  ];

  const resetCurrentTool = () => {
    if (tool === 'fraction_pizza') {
      setDenominator(8);
      setNumerator(3);
    } else if (tool === 'number_line') {
      setStartNum(-3);
      setJumpDelta(7);
    } else if (tool === 'graph_plotter') {
      setGraphType('quadratic');
      setParamA(1);
      setParamB(0);
      setParamC(-2);
    } else {
      setAngleDeg(60);
      setSideA(3);
      setSideB(4);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            {language === 'hi'
              ? 'देखें, हिलाएं और तुरंत समझें'
              : language === 'hinglish'
                ? 'Sliders hilao aur maths ko live dekho'
                : 'See, Touch & Discover — Interactive Simulations'}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tLoc(UI_COPY.nav.visuals, language)}
          </h1>
        </div>

        {/* Segmented Lab Switcher */}
        <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTool(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tool === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Educational Sandbox: Left Interactive Canvas (65%) + Right Control Deck (35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Stage */}
        <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-col justify-between">
          {tool === 'fraction_pizza' && (
            <div className="flex flex-col items-center justify-center py-4 space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'hi'
                  ? 'किसी भी टुकड़े पर क्लिक करके हिस्से बदलें'
                  : 'Click any slice or drag the sliders to feel how fractions work'}
              </p>
              <svg viewBox="0 0 260 260" className="w-64 h-64 sm:w-72 sm:h-72 select-none">
                {/* Outer crust */}
                <circle cx="130" cy="130" r="116" fill="#E6B87A" className="dark:opacity-90" />
                <circle cx="130" cy="130" r="106" fill="#FDF3E3" className="dark:fill-slate-800" />
                {Array.from({length: denominator}).map((_, i) => {
                  const startAngle = (i * 2 * Math.PI) / denominator - Math.PI / 2;
                  const endAngle = ((i + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
                  const x1 = 130 + 104 * Math.cos(startAngle);
                  const y1 = 130 + 104 * Math.sin(startAngle);
                  const x2 = 130 + 104 * Math.cos(endAngle);
                  const y2 = 130 + 104 * Math.sin(endAngle);
                  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
                  const isFilled = i < safeNum;
                  return (
                    <path
                      key={i}
                      d={`M 130 130 L ${x1} ${y1} A 104 104 0 ${largeArc} 1 ${x2} ${y2} Z`}
                      fill={isFilled ? '#0D6E6E' : '#F1F5F9'}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      className="cursor-pointer transition-opacity hover:opacity-85 dark:stroke-slate-900"
                      onClick={() => setNumerator(i + 1 === safeNum ? i : i + 1)}
                    />
                  );
                })}
                <circle cx="130" cy="130" r="6" fill="#F59E0B" />
              </svg>

              <div className="flex flex-wrap items-center justify-center gap-6 text-center pt-2">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Fraction</p>
                  <p className="text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                    <MathText text={`$\\frac{${safeNum}}{${denominator}}$`} />
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Simplified</p>
                  <p className="text-xl font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                    <MathText
                      text={simpDen === 1 ? `$${simpNum}$` : `$\\frac{${simpNum}}{${simpDen}}$`}
                    />
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Decimal</p>
                  <p className="text-xl font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                    {(safeNum / denominator).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Percent</p>
                  <p className="text-xl font-bold font-mono text-amber-700 dark:text-amber-400 tabular-nums">
                    {percent}%
                  </p>
                </div>
              </div>
            </div>
          )}

          {tool === 'number_line' && (
            <div className="flex flex-col items-center justify-center py-6 space-y-6">
              <div className="text-center">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'hi' ? 'जीवंत समीकरण' : 'Live Integer Equation'}
                </p>
                <p className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                  <MathText
                    text={`$(${startNum}) ${jumpDelta >= 0 ? '+' : '-'} ${Math.abs(jumpDelta)} = ${endNum}$`}
                  />
                </p>
              </div>

              <svg viewBox="0 0 560 170" className="w-full max-w-xl overflow-visible">
                {/* Main axis */}
                <line x1="20" y1="115" x2="540" y2="115" stroke="currentColor" strokeWidth="2" className="text-slate-400 dark:text-slate-600" />
                {Array.from({length: 21}).map((_, i) => {
                  const val = i - 10;
                  const x = 30 + i * 25;
                  const isZero = val === 0;
                  const isStart = val === startNum;
                  const isEnd = val === Math.max(-10, Math.min(10, endNum));
                  return (
                    <g key={val}>
                      <line
                        x1={x}
                        y1={isZero ? 103 : 109}
                        x2={x}
                        y2={isZero ? 127 : 121}
                        stroke="currentColor"
                        strokeWidth={isZero ? 2.5 : 1.5}
                        className={isZero ? 'text-slate-900 dark:text-white' : 'text-slate-400'}
                      />
                      <text
                        x={x}
                        y="144"
                        textAnchor="middle"
                        fontSize="11"
                        className={`font-mono ${
                          isEnd
                            ? 'fill-teal-700 dark:fill-teal-400 font-bold'
                            : isStart
                              ? 'fill-amber-700 dark:fill-amber-400 font-bold'
                              : 'fill-slate-500 dark:fill-slate-400'
                        }`}
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Jump Arc */}
                {(() => {
                  const clampedEnd = Math.max(-10, Math.min(10, endNum));
                  const x1 = 30 + (startNum + 10) * 25;
                  const x2 = 30 + (clampedEnd + 10) * 25;
                  const midX = (x1 + x2) / 2;
                  const arcHeight = Math.min(75, Math.max(26, Math.abs(x2 - x1) * 0.35));
                  return (
                    <g>
                      <path
                        d={`M ${x1} 108 Q ${midX} ${108 - arcHeight} ${x2} 108`}
                        fill="none"
                        stroke={jumpDelta >= 0 ? '#0D6E6E' : '#D97706'}
                        strokeWidth="3"
                        strokeDasharray="6 4"
                      />
                      <circle cx={x1} cy="115" r="6" fill="#D97706" />
                      <circle cx={x2} cy="115" r="7" fill="#0D6E6E" />
                      <text
                        x={midX}
                        y={100 - arcHeight * 0.6}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="600"
                        fill={jumpDelta >= 0 ? '#0D6E6E' : '#D97706'}
                      >
                        {jumpDelta >= 0 ? `+${jumpDelta} →` : `${jumpDelta} ←`}
                      </text>
                    </g>
                  );
                })()}
              </svg>
            </div>
          )}

          {tool === 'graph_plotter' && (
            <div className="flex flex-col items-center space-y-4">
              <div className="flex flex-wrap items-center justify-between w-full gap-2">
                <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                  {(['linear', 'quadratic', 'sine'] as const).map((gt) => (
                    <button
                      key={gt}
                      type="button"
                      onClick={() => setGraphType(gt)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                        graphType === gt
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {gt === 'linear' ? 'Line' : gt === 'quadratic' ? 'Parabola' : 'Sine Wave'}
                    </button>
                  ))}
                </div>
                <div className="text-sm font-semibold text-teal-800 dark:text-teal-300">
                  <MathText
                    text={
                      graphType === 'linear'
                        ? `$y = ${paramA}x ${paramC >= 0 ? '+' : '-'} ${Math.abs(paramC)}$`
                        : graphType === 'quadratic'
                          ? `$y = ${(paramA * 0.5).toFixed(1)}x^2 ${paramB >= 0 ? '+' : '-'} ${Math.abs(paramB)}x ${paramC >= 0 ? '+' : '-'} ${Math.abs(paramC)}$`
                          : `$y = ${paramA}\\sin(${paramB || 1}x) ${paramC >= 0 ? '+' : '-'} ${Math.abs(paramC * 0.5).toFixed(1)}$`
                    }
                  />
                </div>
              </div>

              <svg
                viewBox="0 0 440 300"
                className="w-full max-w-lg rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950"
              >
                {/* Grid lines */}
                {Array.from({length: 15}).map((_, i) => {
                  const x = 24 + i * 28;
                  return (
                    <line
                      key={`vx-${i}`}
                      x1={x}
                      y1="0"
                      x2={x}
                      y2="300"
                      stroke="currentColor"
                      strokeWidth="0.7"
                      className="text-slate-200 dark:text-slate-800"
                    />
                  );
                })}
                {Array.from({length: 11}).map((_, i) => {
                  const y = 10 + i * 28;
                  return (
                    <line
                      key={`hz-${i}`}
                      x1="0"
                      y1={y}
                      x2="440"
                      y2={y}
                      stroke="currentColor"
                      strokeWidth="0.7"
                      className="text-slate-200 dark:text-slate-800"
                    />
                  );
                })}
                {/* Axes */}
                <line x1="0" y1="150" x2="440" y2="150" stroke="currentColor" strokeWidth="1.8" className="text-slate-500" />
                <line x1="220" y1="0" x2="220" y2="300" stroke="currentColor" strokeWidth="1.8" className="text-slate-500" />
                <text x="425" y="142" fontSize="11" className="fill-slate-500 font-mono">x</text>
                <text x="228" y="14" fontSize="11" className="fill-slate-500 font-mono">y</text>

                {/* Plotted curve */}
                <path d={graphPath} fill="none" stroke="#0D6E6E" strokeWidth="3" strokeLinecap="round" />

                {/* Y-intercept dot */}
                <circle
                  cx="220"
                  cy={150 - (graphType === 'sine' ? paramC * 0.5 : paramC) * 28}
                  r="5.5"
                  fill="#D97706"
                />
              </svg>
            </div>
          )}

          {tool === 'geometry_angles' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center py-2">
              {/* Protractor Angle Explorer */}
              <div className="flex flex-col items-center">
                <svg viewBox="0 0 240 160" className="w-56 h-40">
                  <path d="M 30 130 A 90 90 0 0 1 210 130" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" className="text-slate-300 dark:text-slate-700" />
                  {/* Base ray */}
                  <line x1="120" y1="130" x2="210" y2="130" stroke="#0D6E6E" strokeWidth="3" strokeLinecap="round" />
                  {/* Rotating ray */}
                  {(() => {
                    const rad = (angleDeg * Math.PI) / 180;
                    const rx = 120 + 90 * Math.cos(rad);
                    const ry = 130 - 90 * Math.sin(rad);
                    const ax = 120 + 36 * Math.cos(rad);
                    const ay = 130 - 36 * Math.sin(rad);
                    const largeArc = angleDeg > 180 ? 1 : 0;
                    return (
                      <g>
                        <path
                          d={`M 156 130 A 36 36 0 ${largeArc} 0 ${ax} ${ay}`}
                          fill="none"
                          stroke="#D97706"
                          strokeWidth="3"
                        />
                        <line x1="120" y1="130" x2={rx} y2={ry} stroke="#0D6E6E" strokeWidth="3" strokeLinecap="round" />
                        <circle cx="120" cy="130" r="5" fill="#D97706" />
                      </g>
                    );
                  })()}
                </svg>
                <p className="text-lg font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                  {angleDeg}°
                </p>
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">{angleCategory}</p>
              </div>

              {/* Right Triangle Pythagoras Visualizer */}
              <div className="flex flex-col items-center">
                <svg viewBox="0 0 220 160" className="w-56 h-40">
                  {(() => {
                    const scale = 16;
                    const x0 = 40;
                    const y0 = 135;
                    const bx = x0 + sideB * scale;
                    const ay = y0 - sideA * scale;
                    return (
                      <g>
                        <polygon
                          points={`${x0},${y0} ${bx},${y0} ${x0},${ay}`}
                          fill="#0D6E6E"
                          fillOpacity="0.14"
                          stroke="#0D6E6E"
                          strokeWidth="2.5"
                        />
                        <rect x={x0} y={y0 - 12} width="12" height="12" fill="none" stroke="#D97706" strokeWidth="1.8" />
                        <text x={x0 - 16} y={(y0 + ay) / 2} fontSize="12" className="fill-slate-700 dark:fill-slate-200 font-mono">
                          a={sideA}
                        </text>
                        <text x={(x0 + bx) / 2 - 12} y={y0 + 18} fontSize="12" className="fill-slate-700 dark:fill-slate-200 font-mono">
                          b={sideB}
                        </text>
                        <text x={(x0 + bx) / 2 + 8} y={(y0 + ay) / 2 - 6} fontSize="12" className="fill-amber-700 dark:fill-amber-400 font-mono font-semibold">
                          c={hypC.toFixed(2)}
                        </text>
                      </g>
                    );
                  })()}
                </svg>
                <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                  <MathText text={`$${sideA}^2 + ${sideB}^2 = ${sideA * sideA + sideB * sideB} \\implies c = ${hypC.toFixed(2)}$`} />
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Control & Concept Deck (35%) */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                {language === 'hi' ? 'नियंत्रण पैनल' : 'Interactive Controls'}
              </h2>
              <button
                type="button"
                onClick={resetCurrentTool}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-teal-700 dark:hover:text-teal-400 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {language === 'hi' ? 'रीसेट' : 'Reset'}
              </button>
            </div>

            {tool === 'fraction_pizza' && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                    <label htmlFor="num-slider">Numerator (Slices Taken)</label>
                    <span className="font-mono tabular-nums">{safeNum} slices</span>
                  </div>
                  <input
                    id="num-slider"
                    type="range"
                    min={0}
                    max={denominator}
                    value={safeNum}
                    onChange={(e) => setNumerator(Number(e.target.value))}
                    className="mt-2 w-full accent-teal-700"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                    <label htmlFor="den-slider">Denominator (Total Equal Slices)</label>
                    <span className="font-mono tabular-nums">{denominator} slices</span>
                  </div>
                  <input
                    id="den-slider"
                    type="range"
                    min={2}
                    max={12}
                    value={denominator}
                    onChange={(e) => {
                      const d = Number(e.target.value);
                      setDenominator(d);
                      if (numerator > d) setNumerator(d);
                    }}
                    className="mt-2 w-full accent-teal-700"
                  />
                </div>
                <p className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {language === 'hi'
                    ? 'ध्यान दें: जब हर (Denominator) बढ़ता है, तो हर टुकड़ा छोटा हो जाता है!'
                    : 'Notice: as the denominator grows, each slice gets thinner — that is why 1/3 is bigger than 1/8!'}
                </p>
              </div>
            )}

            {tool === 'number_line' && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                    <label htmlFor="start-slider">Starting Position (a)</label>
                    <span className="font-mono tabular-nums">{startNum}</span>
                  </div>
                  <input
                    id="start-slider"
                    type="range"
                    min={-10}
                    max={10}
                    value={startNum}
                    onChange={(e) => setStartNum(Number(e.target.value))}
                    className="mt-2 w-full accent-amber-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                    <label htmlFor="jump-slider">Jump Amount (b)</label>
                    <span className="font-mono tabular-nums">{jumpDelta >= 0 ? `+${jumpDelta}` : jumpDelta} steps</span>
                  </div>
                  <input
                    id="jump-slider"
                    type="range"
                    min={-10}
                    max={10}
                    value={jumpDelta}
                    onChange={(e) => setJumpDelta(Number(e.target.value))}
                    className="mt-2 w-full accent-teal-700"
                  />
                </div>
                <p className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {language === 'hi'
                    ? 'धनात्मक जोड़ने पर दाएँ (+) और ऋणात्मक जोड़ने पर बाएँ (−) कदम बढ़ते हैं।'
                    : 'Positive jumps always hop right; negative jumps hop left — zero is simply the middle landmark.'}
                </p>
              </div>
            )}

            {tool === 'graph_plotter' && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                    <label htmlFor="pa-slider">
                      {graphType === 'linear' ? 'Slope (m)' : graphType === 'quadratic' ? 'Curvature (a)' : 'Amplitude (A)'}
                    </label>
                    <span className="font-mono tabular-nums">{paramA}</span>
                  </div>
                  <input
                    id="pa-slider"
                    type="range"
                    min={-4}
                    max={4}
                    step={0.5}
                    value={paramA}
                    onChange={(e) => setParamA(Number(e.target.value))}
                    className="mt-2 w-full accent-teal-700"
                  />
                </div>
                {graphType !== 'linear' && (
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                      <label htmlFor="pb-slider">
                        {graphType === 'quadratic' ? 'Horizontal Tilt (b)' : 'Frequency (B)'}
                      </label>
                      <span className="font-mono tabular-nums">{paramB}</span>
                    </div>
                    <input
                      id="pb-slider"
                      type="range"
                      min={-3}
                      max={3}
                      step={0.5}
                      value={paramB}
                      onChange={(e) => setParamB(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>
                )}
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                    <label htmlFor="pc-slider">Vertical Shift / y-Intercept (c)</label>
                    <span className="font-mono tabular-nums">{paramC} units</span>
                  </div>
                  <input
                    id="pc-slider"
                    type="range"
                    min={-4}
                    max={4}
                    step={0.5}
                    value={paramC}
                    onChange={(e) => setParamC(Number(e.target.value))}
                    className="mt-2 w-full accent-amber-600"
                  />
                </div>
                <p className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {language === 'hi'
                    ? 'नारंगी बिंदु y-अक्ष का कटान बिंदु (c) दिखाता है। c बदलने पर पूरा ग्राफ ऊपर-नीचे खिसकता है।'
                    : 'The amber marker tracks the y-intercept. Slide c to watch the entire curve lift up or down without changing shape.'}
                </p>
              </div>
            )}

            {tool === 'geometry_angles' && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                    <label htmlFor="angle-slider">Angle (θ)</label>
                    <span className="font-mono tabular-nums">{angleDeg}°</span>
                  </div>
                  <input
                    id="angle-slider"
                    type="range"
                    min={10}
                    max={180}
                    step={5}
                    value={angleDeg}
                    onChange={(e) => setAngleDeg(Number(e.target.value))}
                    className="mt-2 w-full accent-teal-700"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                    <label htmlFor="sidea-slider">Right Triangle Height (a)</label>
                    <span className="font-mono tabular-nums">{sideA} units</span>
                  </div>
                  <input
                    id="sidea-slider"
                    type="range"
                    min={1}
                    max={6}
                    value={sideA}
                    onChange={(e) => setSideA(Number(e.target.value))}
                    className="mt-2 w-full accent-teal-700"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                    <label htmlFor="sideb-slider">Right Triangle Base (b)</label>
                    <span className="font-mono tabular-nums">{sideB} units</span>
                  </div>
                  <input
                    id="sideb-slider"
                    type="range"
                    min={1}
                    max={8}
                    value={sideB}
                    onChange={(e) => setSideB(Number(e.target.value))}
                    className="mt-2 w-full accent-amber-600"
                  />
                </div>
                <p className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {language === 'hi'
                    ? 'a = 3 और b = 4 पर कर्ण c = 5 बनता है — यही प्रसिद्ध (3, 4, 5) पाइथागोरस त्रिक है!'
                    : 'Set a = 3 and b = 4 to see the classic (3, 4, 5) Pythagorean triple appear naturally.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
