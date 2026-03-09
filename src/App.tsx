import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  PieChart,
  Pie,
  Cell,
  Sector,
  Treemap,
} from "recharts";

const COLORS = {
  Engineering: "#f97316",
  "Medical Science": "#22d3ee",
  "Commerce Business": "#a78bfa",
  "Social Science": "#34d399",
  "Arts Design": "#fb7185",
  Education: "#fbbf24",
  Law: "#60a5fa",
  Other: "#94a3b8",
};

const SKILL_COLORS = [
  "#f97316",
  "#22d3ee",
  "#a78bfa",
  "#34d399",
  "#fb7185",
  "#fbbf24",
];

const DATA = {
  total: 4894,
  state_major: {
    "Andhra Pradesh": {
      "Commerce Business": 264,
      Engineering: 89,
      "Medical Science": 62,
      "Social Science": 459,
      Other: 125,
      Law: 50,
      Education: 276,
      "Arts Design": 289,
    },
    Goa: { "Commerce Business": 161, Engineering: 621, "Medical Science": 4 },
    Karnataka: { "Commerce Business": 6, Engineering: 36 },
    "Tamil Nadu": {
      Engineering: 10,
      "Medical Science": 3,
      "Social Science": 3,
    },
    Maharashtra: { "Commerce Business": 28 },
    Telangana: { "Commerce Business": 1, Engineering: 2 },
  },
  major_counts: {
    Engineering: 2195,
    "Medical Science": 817,
    "Commerce Business": 672,
    "Social Science": 468,
    "Arts Design": 289,
    Education: 276,
    Other: 125,
    Law: 50,
  },
  skill_counts: {
    Practical: 1969,
    Analytical: 957,
    Organising: 705,
    Creative: 500,
    Cooperative: 461,
    Competitive: 241,
  },
  gender_major: {
    Female: {
      "Commerce Business": 168,
      Engineering: 573,
      "Medical Science": 146,
      "Social Science": 115,
      Other: 24,
      Law: 14,
      Education: 63,
      "Arts Design": 78,
    },
    Male: {
      "Commerce Business": 165,
      Engineering: 539,
      "Medical Science": 161,
      "Social Science": 103,
      Other: 13,
      Law: 7,
      Education: 60,
      "Arts Design": 71,
    },
  },
  top_careers: {
    "Transportation Engineer": 1185,
    "Civil Engineer": 1129,
    "Solar Energy Systems Engineer": 1056,
    "Manufacturing Engineer": 855,
    Astronomer: 548,
    "Immigration & Customs Inspector": 434,
    Barista: 296,
    "Biochemists & Biophysicist": 251,
    "Broadcast News Analyst": 235,
    "Airforce Pilot": 235,
    "Information Security Analyst": 221,
    "Aerospace Engineer": 216,
    "Political Scientist": 208,
    "Landscape Architect": 224,
  },
  minor_cluster: {
    Technology: 3042,
    Healthcare: 552,
    "Business Management": 453,
    Finance: 440,
    "Creative Arts": 178,
    Education: 143,
    Other: 83,
  },
  skill_major: {
    Practical: {
      Engineering: 965,
      "Medical Science": 322,
      "Commerce Business": 231,
      "Social Science": 155,
      "Arts Design": 131,
      Education: 95,
      Other: 50,
      Law: 20,
    },
    Analytical: {
      Engineering: 394,
      "Medical Science": 185,
      "Commerce Business": 128,
      "Social Science": 103,
      "Arts Design": 51,
      Education: 65,
      Other: 23,
      Law: 7,
    },
    Organising: {
      Engineering: 297,
      "Medical Science": 123,
      "Commerce Business": 106,
      "Social Science": 61,
      "Arts Design": 40,
      Education: 43,
      Other: 24,
      Law: 11,
    },
    Creative: {
      Engineering: 202,
      "Medical Science": 61,
      "Commerce Business": 96,
      "Social Science": 70,
      "Arts Design": 28,
      Education: 32,
      Other: 8,
      Law: 3,
    },
    Cooperative: {
      Engineering: 195,
      "Medical Science": 83,
      "Commerce Business": 74,
      "Social Science": 47,
      "Arts Design": 23,
      Education: 24,
      Other: 10,
      Law: 5,
    },
    Competitive: {
      Engineering: 124,
      "Medical Science": 34,
      "Commerce Business": 33,
      "Social Science": 20,
      "Arts Design": 8,
      Education: 12,
      Other: 6,
      Law: 4,
    },
  },
  major_minor: {
    Engineering: {
      Technology: 1346,
      Healthcare: 260,
      Finance: 209,
      "Business Management": 202,
      "Creative Arts": 69,
      Education: 67,
      Other: 41,
    },
    "Medical Science": {
      Technology: 544,
      Healthcare: 75,
      "Business Management": 69,
      Finance: 67,
      "Creative Arts": 32,
      Education: 21,
      Other: 8,
    },
    "Commerce Business": {
      Technology: 411,
      Finance: 57,
      "Business Management": 54,
      Healthcare: 80,
      "Creative Arts": 33,
      Education: 20,
      Other: 16,
    },
    "Social Science": {
      Technology: 293,
      "Business Management": 46,
      Finance: 41,
      Healthcare: 55,
      "Creative Arts": 15,
      Education: 9,
      Other: 9,
    },
    "Arts Design": {
      Technology: 171,
      Finance: 33,
      Healthcare: 32,
      "Business Management": 24,
      "Creative Arts": 12,
      Education: 12,
      Other: 5,
    },
    Education: {
      Technology: 175,
      "Business Management": 34,
      Healthcare: 29,
      Finance: 17,
      "Creative Arts": 10,
      Education: 7,
      Other: 4,
    },
  },
};

const majorColors = {
  Engineering: "#f97316",
  "Medical Science": "#22d3ee",
  "Commerce Business": "#a78bfa",
  "Social Science": "#34d399",
  "Arts Design": "#fb7185",
  Education: "#fbbf24",
  Law: "#60a5fa",
  Other: "#94a3b8",
};
const minorColors = {
  Technology: "#f97316",
  Healthcare: "#22d3ee",
  "Business Management": "#a78bfa",
  Finance: "#34d399",
  "Creative Arts": "#fb7185",
  Education: "#fbbf24",
  Other: "#94a3b8",
  Law: "#60a5fa",
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: 8,
          padding: "10px 14px",
        }}
      >
        <p
          style={{
            color: "#94a3b8",
            marginBottom: 6,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
          }}
        >
          {label}
        </p>
        {payload.map((p, i) => (
          <p
            key={i}
            style={{
              color: p.fill || p.color,
              margin: "2px 0",
              fontSize: 12,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {p.name}: <strong>{p.value?.toLocaleString()}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const renderActiveShape = (props) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
    payload,
    percent,
    value,
  } = props;
  return (
    <g>
      <text
        x={cx}
        y={cy - 12}
        textAnchor="middle"
        fill="#f1f5f9"
        style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18 }}
      >
        {payload.name}
      </text>
      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        fill="#94a3b8"
        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}
      >
        {value.toLocaleString()} students
      </text>
      <text
        x={cx}
        y={cy + 34}
        textAnchor="middle"
        fill={fill}
        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12 }}
      >
        {(percent * 100).toFixed(1)}%
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius - 4}
        outerRadius={innerRadius - 2}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

const STATES = [
  "Andhra Pradesh",
  "Goa",
  "Karnataka",
  "Tamil Nadu",
  "Maharashtra",
  "Telangana",
];
const ALL_MAJORS = [
  "Engineering",
  "Medical Science",
  "Commerce Business",
  "Social Science",
  "Arts Design",
  "Education",
  "Law",
  "Other",
];

export default function Dashboard() {
  const [activeState, setActiveState] = useState("Andhra Pradesh");
  const [activeMajorPie, setActiveMajorPie] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  const stateBarData = STATES.map((state) => ({
    state: state === "Andhra Pradesh" ? "AP" : state,
    fullName: state,
    ...DATA.state_major[state],
  }));

  const majorPieData = Object.entries(DATA.major_counts).map(
    ([name, value]) => ({ name, value })
  );

  const skillRadarData = Object.entries(DATA.skill_counts).map(
    ([skill, count]) => ({
      skill,
      count,
      max: 2000,
    })
  );

  const careerData = Object.entries(DATA.top_careers)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, value]) => ({
      name: name.length > 28 ? name.slice(0, 28) + "…" : name,
      value,
    }));

  const selectedStateMajors = DATA.state_major[activeState] || {};
  const stateMajorData = Object.entries(selectedStateMajors)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value }));

  const genderData = ["Female", "Male"].map((g) => ({
    gender: g,
    ...DATA.gender_major[g],
  }));

  const minorTreeData = Object.entries(DATA.minor_cluster).map(
    ([name, size]) => ({ name, size })
  );

  const minorPieData = Object.entries(DATA.minor_cluster).map(
    ([name, value]) => ({ name, value })
  );

  const skillMajorData = Object.entries(DATA.skill_major).map(
    ([skill, majors]) => ({
      skill,
      ...majors,
    })
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #060c18; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0f172a; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
        .dash-container { min-height: 100vh; background: #060c18; color: #f1f5f9; font-family: 'DM Sans', sans-serif; padding: 0 0 60px; }
        .header { background: linear-gradient(135deg, #0f172a 0%, #1e1a3a 60%, #0f172a 100%); border-bottom: 1px solid #1e293b; padding: 28px 40px 24px; position: relative; overflow: hidden; }
        .header::before { content: ''; position: absolute; top: -60px; right: -60px; width: 300px; height: 300px; background: radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%); pointer-events: none; }
        .header::after { content: ''; position: absolute; bottom: -80px; left: 100px; width: 250px; height: 250px; background: radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%); pointer-events: none; }
        .header-top { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 16px; }
        .header-badge { background: rgba(249,115,22,0.15); border: 1px solid rgba(249,115,22,0.3); color: #fb923c; font-size: 11px; font-weight: 600; letter-spacing: 2px; padding: 4px 12px; border-radius: 20px; margin-bottom: 10px; display: inline-block; text-transform: uppercase; }
        .header-title { font-family: 'DM Serif Display', serif; font-size: 32px; color: #f1f5f9; line-height: 1.15; }
        .header-title span { color: #f97316; }
        .header-subtitle { color: #64748b; font-size: 14px; margin-top: 6px; font-weight: 400; }
        .stat-cards { display: flex; gap: 16px; flex-wrap: wrap; }
        .stat-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 14px 22px; min-width: 120px; }
        .stat-card .val { font-family: 'DM Serif Display', serif; font-size: 26px; color: #f1f5f9; }
        .stat-card .lbl { font-size: 11px; color: #64748b; font-weight: 500; text-transform: uppercase; letter-spacing: 1px; margin-top: 2px; }
        .nav-tabs { display: flex; gap: 4px; padding: 16px 40px 0; border-bottom: 1px solid #1e293b; }
        .nav-tab { padding: 10px 20px; font-size: 13px; font-weight: 500; cursor: pointer; border: none; background: none; color: #64748b; border-bottom: 2px solid transparent; margin-bottom: -1px; transition: all 0.2s; font-family: 'DM Sans', sans-serif; }
        .nav-tab:hover { color: #94a3b8; }
        .nav-tab.active { color: #f97316; border-bottom-color: #f97316; }
        .content { padding: 28px 40px; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
        .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; margin-bottom: 20px; }
        .grid-6040 { display: grid; grid-template-columns: 3fr 2fr; gap: 20px; margin-bottom: 20px; }
        .grid-4060 { display: grid; grid-template-columns: 2fr 3fr; gap: 20px; margin-bottom: 20px; }
        .card { background: #0d1729; border: 1px solid #1e293b; border-radius: 16px; padding: 24px; position: relative; overflow: hidden; }
        .card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(249,115,22,0.4), transparent); }
        .card-title { font-family: 'DM Serif Display', serif; font-size: 17px; color: #e2e8f0; margin-bottom: 4px; }
        .card-sub { font-size: 12px; color: #475569; margin-bottom: 18px; }
        .state-btn { padding: 6px 14px; border-radius: 8px; border: 1px solid #1e293b; background: #0d1729; color: #64748b; font-size: 12px; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s; margin: 0 4px 6px 0; }
        .state-btn:hover { border-color: #334155; color: #94a3b8; }
        .state-btn.active { border-color: #f97316; background: rgba(249,115,22,0.1); color: #f97316; }
        .legend-row { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 12px; color: #94a3b8; }
        .legend-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .insight-box { background: rgba(249,115,22,0.06); border: 1px solid rgba(249,115,22,0.2); border-radius: 10px; padding: 14px 16px; margin-top: 14px; }
        .insight-box p { font-size: 12px; color: #cbd5e1; line-height: 1.6; }
        .insight-box strong { color: #f97316; }
        .career-bar-row { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
        .career-name { font-size: 12px; color: #94a3b8; width: 200px; text-align: right; flex-shrink: 0; }
        .career-bar-bg { flex: 1; height: 26px; background: #1e293b; border-radius: 5px; overflow: hidden; position: relative; }
        .career-bar-fill { height: 100%; border-radius: 5px; display: flex; align-items: center; padding: 0 10px; justify-content: flex-end; }
        .career-val { font-size: 11px; font-weight: 600; color: #0f172a; }
        .skill-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        .skill-item { background: #0f1f3a; border: 1px solid #1e293b; border-radius: 10px; padding: 14px; text-align: center; }
        .skill-name { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
        .skill-bar-v { height: 60px; background: #1e293b; border-radius: 4px; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; }
        .skill-bar-v-fill { border-radius: 4px 4px 0 0; transition: all 0.3s; }
        .skill-count { font-size: 14px; font-weight: 700; margin-top: 6px; }
        .flow-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .flow-item { background: #0f1f3a; border: 1px solid #1e293b; border-radius: 10px; padding: 12px; }
        .flow-major { font-size: 12px; font-weight: 600; margin-bottom: 8px; }
        .flow-minor-bars { display: flex; flex-direction: column; gap: 4px; }
        .flow-minor-row { display: flex; align-items: center; gap: 8px; }
        .flow-minor-name { font-size: 10px; color: #64748b; width: 95px; flex-shrink: 0; }
        .flow-minor-bg { flex: 1; height: 14px; background: #1e293b; border-radius: 3px; overflow: hidden; }
        .flow-minor-fill { height: 100%; border-radius: 3px; }
        .flow-minor-val { font-size: 10px; color: #64748b; width: 32px; text-align: right; flex-shrink: 0; }
        .full-width { grid-column: 1 / -1; }
        @media (max-width: 900px) {
          .grid-2, .grid-3, .grid-6040, .grid-4060 { grid-template-columns: 1fr; }
          .header { padding: 20px; }
          .content { padding: 16px 20px; }
          .nav-tabs { padding: 12px 20px 0; overflow-x: auto; }
          .stat-cards { gap: 10px; }
        }
      `}</style>
      <div className="dash-container">
        {/* HEADER */}
        <div className="header">
          <div className="header-top">
            <div>
              <div className="header-badge">
                🎓 DishaAI · Career Intelligence Platform
              </div>
              <div className="header-title">
                Student Career <span>Preference</span>
                <br />
                Analytics Dashboard
              </div>
              <div className="header-subtitle">
                Region-wise subject preferences & career recommendations across
                4,894 students
              </div>
            </div>
            <div className="stat-cards">
              <div className="stat-card">
                <div className="val">4,894</div>
                <div className="lbl">Students</div>
              </div>
              <div className="stat-card">
                <div className="val">251</div>
                <div className="lbl">Schools</div>
              </div>
              <div className="stat-card">
                <div className="val">8</div>
                <div className="lbl">Subject Clusters</div>
              </div>
              <div className="stat-card">
                <div className="val">6+</div>
                <div className="lbl">States Covered</div>
              </div>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="nav-tabs">
          {["overview", "regions", "careers", "skills"].map((tab) => (
            <button
              key={tab}
              className={`nav-tab${activeTab === tab ? " active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {
                {
                  overview: "📊 Overview",
                  regions: "🗺️ State Analysis",
                  careers: "🎯 Career Paths",
                  skills: "🧠 Skills & Traits",
                }[tab]
              }
            </button>
          ))}
        </div>

        <div className="content">
          {/* ── OVERVIEW TAB ── */}
          {activeTab === "overview" && (
            <>
              <div className="grid-6040">
                {/* Major Subject Distribution */}
                <div className="card">
                  <div className="card-title">
                    Subject Preference Distribution
                  </div>
                  <div className="card-sub">
                    Dominant major cluster across all students
                  </div>
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart
                      data={Object.entries(DATA.major_counts)
                        .sort((a, b) => b[1] - a[1])
                        .map(([name, value]) => ({ name, value }))}
                      margin={{ top: 0, right: 10, left: -10, bottom: 40 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis
                        dataKey="name"
                        tick={{
                          fill: "#64748b",
                          fontSize: 11,
                          fontFamily: "'DM Sans',sans-serif",
                        }}
                        angle={-35}
                        textAnchor="end"
                        interval={0}
                      />
                      <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {Object.entries(DATA.major_counts)
                          .sort((a, b) => b[1] - a[1])
                          .map(([name], i) => (
                            <Cell
                              key={i}
                              fill={majorColors[name] || "#94a3b8"}
                            />
                          ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Donut */}
                <div className="card">
                  <div className="card-title">Subject Share</div>
                  <div className="card-sub">Click a segment to explore</div>
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        activeIndex={activeMajorPie}
                        activeShape={renderActiveShape}
                        data={majorPieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={75}
                        outerRadius={105}
                        dataKey="value"
                        onMouseEnter={(_, idx) => setActiveMajorPie(idx)}
                      >
                        {majorPieData.map((entry, i) => (
                          <Cell
                            key={i}
                            fill={majorColors[entry.name] || "#94a3b8"}
                          />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px 14px",
                      marginTop: 8,
                    }}
                  >
                    {majorPieData.map((e, i) => (
                      <div
                        key={i}
                        className="legend-row"
                        style={{ cursor: "pointer" }}
                        onClick={() => setActiveMajorPie(i)}
                      >
                        <div
                          className="legend-dot"
                          style={{
                            background: majorColors[e.name] || "#94a3b8",
                          }}
                        />
                        <span style={{ fontSize: 11 }}>{e.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Gender + Minor Cluster */}
              <div className="grid-2">
                <div className="card">
                  <div className="card-title">Subject Preference by Gender</div>
                  <div className="card-sub">
                    Female vs Male distribution across major clusters
                  </div>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart
                      data={genderData}
                      margin={{ top: 0, right: 10, left: -10, bottom: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis
                        dataKey="gender"
                        tick={{ fill: "#64748b", fontSize: 12 }}
                      />
                      <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend
                        wrapperStyle={{ fontSize: 11, color: "#64748b" }}
                      />
                      {ALL_MAJORS.slice(0, 5).map((m) => (
                        <Bar
                          key={m}
                          dataKey={m}
                          stackId="a"
                          fill={majorColors[m]}
                        />
                      ))}
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="insight-box">
                    <p>
                      Both female and male students show strong inclination
                      toward <strong>Engineering</strong> (~48%). Female
                      students show slightly higher representation in{" "}
                      <strong>Medical Science</strong> relative to males.
                    </p>
                  </div>
                </div>

                <div className="card">
                  <div className="card-title">Secondary Interest Areas</div>
                  <div className="card-sub">
                    Minor cluster preferences across students
                  </div>
                  <ResponsiveContainer width="100%" height={240}>
                    <PieChart>
                      <Pie
                        data={minorPieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={95}
                        dataKey="value"
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        labelLine={{ stroke: "#334155", strokeWidth: 1 }}
                      >
                        {minorPieData.map((entry, i) => (
                          <Cell
                            key={i}
                            fill={minorColors[entry.name] || "#94a3b8"}
                          />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="insight-box">
                    <p>
                      <strong>Technology</strong> dominates as secondary
                      interest (62%), followed by <strong>Healthcare</strong>{" "}
                      (11%) and <strong>Business Management</strong> (9%).
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ── REGIONS TAB ── */}
          {activeTab === "regions" && (
            <>
              {/* State selector */}
              <div className="card" style={{ marginBottom: 20 }}>
                <div className="card-title">
                  State-wise Subject Preference Explorer
                </div>
                <div className="card-sub">
                  Select a state to drill down into its subject cluster
                  distribution
                </div>
                <div style={{ marginBottom: 16 }}>
                  {STATES.map((s) => (
                    <button
                      key={s}
                      className={`state-btn${
                        activeState === s ? " active" : ""
                      }`}
                      onClick={() => setActiveState(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 20,
                  }}
                >
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart
                      data={stateMajorData}
                      margin={{ top: 0, right: 10, left: -10, bottom: 40 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: "#64748b", fontSize: 11 }}
                        angle={-30}
                        textAnchor="end"
                        interval={0}
                      />
                      <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {stateMajorData.map((entry, i) => (
                          <Cell
                            key={i}
                            fill={majorColors[entry.name] || "#94a3b8"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                  <div>
                    <div
                      style={{
                        marginBottom: 12,
                        color: "#94a3b8",
                        fontSize: 12,
                      }}
                    >
                      <span
                        style={{
                          color: "#f97316",
                          fontSize: 15,
                          fontFamily: "'DM Serif Display',serif",
                        }}
                      >
                        {activeState}
                      </span>{" "}
                      · Subject Breakdown
                    </div>
                    {stateMajorData.map((item, i) => {
                      const max = stateMajorData[0]?.value || 1;
                      return (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            marginBottom: 8,
                          }}
                        >
                          <div
                            style={{
                              width: 120,
                              fontSize: 11,
                              color: "#94a3b8",
                              textAlign: "right",
                            }}
                          >
                            {item.name}
                          </div>
                          <div
                            style={{
                              flex: 1,
                              height: 20,
                              background: "#1e293b",
                              borderRadius: 4,
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                width: `${(item.value / max) * 100}%`,
                                height: "100%",
                                background: majorColors[item.name] || "#94a3b8",
                                borderRadius: 4,
                                transition: "width 0.4s ease",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              width: 40,
                              fontSize: 11,
                              color: "#64748b",
                            }}
                          >
                            {item.value}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* State comparison */}
              <div className="card">
                <div className="card-title">
                  All States — Major Subject Comparison
                </div>
                <div className="card-sub">
                  Engineering, Social Science, Commerce & more across regions
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart
                    data={stateBarData}
                    margin={{ top: 0, right: 20, left: -10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis
                      dataKey="state"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                    />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 11, color: "#64748b" }} />
                    {ALL_MAJORS.map((m) => (
                      <Bar
                        key={m}
                        dataKey={m}
                        stackId="a"
                        fill={majorColors[m]}
                      />
                    ))}
                  </BarChart>
                </ResponsiveContainer>

                <div className="insight-box">
                  <p>
                    <strong>Andhra Pradesh</strong> shows the most diverse
                    distribution with high <strong>Social Science</strong>{" "}
                    (459), <strong>Arts Design</strong> (289) and{" "}
                    <strong>Education</strong> (276) preferences — indicating
                    broader academic aspirations. <strong>Goa</strong> students
                    overwhelmingly prefer <strong>Engineering</strong> (621/786
                    = 79%), while also showing strong{" "}
                    <strong>Commerce Business</strong> interest linked to Goa's
                    tourism economy.
                    <strong> Karnataka</strong> students lean Engineering (86%
                    of identified students).
                  </p>
                </div>
              </div>
            </>
          )}

          {/* ── CAREERS TAB ── */}
          {activeTab === "careers" && (
            <>
              {/* Top careers */}
              <div className="card" style={{ marginBottom: 20 }}>
                <div className="card-title">
                  Top 10 Most Recommended Career Paths
                </div>
                <div className="card-sub">
                  Based on assessment outputs across all students
                </div>
                {careerData.map((c, i) => {
                  const pct = c.value / careerData[0].value;
                  const grad =
                    i < 3 ? "#f97316" : i < 6 ? "#a78bfa" : "#22d3ee";
                  return (
                    <div key={i} className="career-bar-row">
                      <div className="career-name">{c.name}</div>
                      <div className="career-bar-bg">
                        <div
                          className="career-bar-fill"
                          style={{
                            width: `${pct * 100}%`,
                            background: `linear-gradient(90deg, ${grad}cc, ${grad})`,
                          }}
                        >
                          <span className="career-val">
                            {c.value.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Major → Minor flow */}
              <div className="card" style={{ marginBottom: 20 }}>
                <div className="card-title">
                  Major Subject → Secondary Interest Mapping
                </div>
                <div className="card-sub">
                  For each major cluster, how students' secondary interests
                  distribute
                </div>
                <div className="flow-grid">
                  {Object.entries(DATA.major_minor).map(([major, minors]) => {
                    const total = Object.values(minors).reduce(
                      (a, b) => a + b,
                      0
                    );
                    const sorted = Object.entries(minors)
                      .sort((a, b) => b[1] - a[1])
                      .slice(0, 5);
                    return (
                      <div key={major} className="flow-item">
                        <div
                          className="flow-major"
                          style={{ color: majorColors[major] || "#f1f5f9" }}
                        >
                          {major}{" "}
                          <span style={{ color: "#475569", fontWeight: 400 }}>
                            ({total})
                          </span>
                        </div>
                        <div className="flow-minor-bars">
                          {sorted.map(([name, val]) => (
                            <div key={name} className="flow-minor-row">
                              <div className="flow-minor-name">{name}</div>
                              <div className="flow-minor-bg">
                                <div
                                  className="flow-minor-fill"
                                  style={{
                                    width: `${(val / sorted[0][1]) * 100}%`,
                                    background: minorColors[name] || "#64748b",
                                  }}
                                />
                              </div>
                              <div className="flow-minor-val">{val}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="card">
                <div className="card-title">Career Path Insights by Region</div>
                <div className="card-sub">
                  Key observations from DishaAI assessment data
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 14,
                  }}
                >
                  {[
                    {
                      region: "Goa",
                      icon: "🌊",
                      insight:
                        "Engineering-first career aspiration dominates — Civil, Solar, and Transportation engineering top charts. Reflects infrastructure growth ambitions.",
                      color: "#f97316",
                    },
                    {
                      region: "Andhra Pradesh",
                      icon: "🌿",
                      insight:
                        "Diverse career aspirations spanning Law, Education, Social Sciences, and Arts. Political Scientist and Broadcast Analyst among notable choices.",
                      color: "#22d3ee",
                    },
                    {
                      region: "All Regions",
                      icon: "💡",
                      insight:
                        "Technology is the universal secondary interest (62%). Almost every major subject track ultimately converges on tech-adjacent careers.",
                      color: "#a78bfa",
                    },
                    {
                      region: "Engineering Track",
                      icon: "⚙️",
                      insight:
                        "Leads to Transportation Engineer (1185), Civil Engineer (1129), Solar Energy Engineer (1056) — clean energy and infrastructure dominate.",
                      color: "#34d399",
                    },
                    {
                      region: "Medical Track",
                      icon: "🔬",
                      insight:
                        "Biochemists, Biophysicists, and Aerospace Engineers appear alongside medical roles, showing multi-disciplinary aspirations.",
                      color: "#fb7185",
                    },
                    {
                      region: "Commerce Track",
                      icon: "📊",
                      insight:
                        "Tech, Finance, and Business Management are top secondary interests, aligning with FinTech and startup ecosystem growth.",
                      color: "#fbbf24",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      style={{
                        background: "#0f1f3a",
                        border: `1px solid ${item.color}30`,
                        borderRadius: 12,
                        padding: "16px 14px",
                      }}
                    >
                      <div style={{ fontSize: 22, marginBottom: 8 }}>
                        {item.icon}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: item.color,
                          marginBottom: 6,
                        }}
                      >
                        {item.region}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: "#94a3b8",
                          lineHeight: 1.6,
                        }}
                      >
                        {item.insight}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ── SKILLS TAB ── */}
          {activeTab === "skills" && (
            <>
              <div className="grid-2" style={{ marginBottom: 20 }}>
                {/* Skill radar */}
                <div className="card">
                  <div className="card-title">
                    Primary Skill Profile Distribution
                  </div>
                  <div className="card-sub">
                    Dominant aptitude/personality traits identified
                  </div>
                  <ResponsiveContainer width="100%" height={280}>
                    <RadarChart
                      data={Object.entries(DATA.skill_counts).map(
                        ([skill, count]) => ({ skill, count })
                      )}
                    >
                      <PolarGrid stroke="#1e293b" />
                      <PolarAngleAxis
                        dataKey="skill"
                        tick={{
                          fill: "#64748b",
                          fontSize: 12,
                          fontFamily: "'DM Sans',sans-serif",
                        }}
                      />
                      <PolarRadiusAxis
                        angle={90}
                        domain={[0, 2000]}
                        tick={{ fill: "#334155", fontSize: 10 }}
                      />
                      <Radar
                        name="Students"
                        dataKey="count"
                        stroke="#f97316"
                        fill="#f97316"
                        fillOpacity={0.25}
                      />
                      <Tooltip content={<CustomTooltip />} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* Skill counts */}
                <div className="card">
                  <div className="card-title">Skill Breakdown</div>
                  <div className="card-sub">
                    Student count per primary aptitude
                  </div>
                  <div className="skill-grid">
                    {Object.entries(DATA.skill_counts).map(
                      ([skill, count], i) => (
                        <div key={skill} className="skill-item">
                          <div
                            className="skill-name"
                            style={{ color: SKILL_COLORS[i] }}
                          >
                            {skill}
                          </div>
                          <div className="skill-bar-v">
                            <div
                              className="skill-bar-v-fill"
                              style={{
                                height: `${(count / 1969) * 100}%`,
                                background: SKILL_COLORS[i],
                              }}
                            />
                          </div>
                          <div
                            className="skill-count"
                            style={{ color: SKILL_COLORS[i] }}
                          >
                            {count.toLocaleString()}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                  <div className="insight-box">
                    <p>
                      <strong>Practical</strong> skill is the most dominant
                      (40%), indicating hands-on, applied learners.{" "}
                      <strong>Analytical</strong> (20%) and{" "}
                      <strong>Organising</strong> (14%) follow, showing
                      structured thinking as key traits.
                    </p>
                  </div>
                </div>
              </div>

              {/* Skill → Major */}
              <div className="card">
                <div className="card-title">
                  Skill → Subject Cluster Pathway
                </div>
                <div className="card-sub">
                  How each primary skill type maps to subject preferences
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={skillMajorData}
                    margin={{ top: 0, right: 20, left: -10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis
                      dataKey="skill"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                    />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 11, color: "#64748b" }} />
                    {ALL_MAJORS.slice(0, 5).map((m) => (
                      <Bar
                        key={m}
                        dataKey={m}
                        stackId="a"
                        fill={majorColors[m]}
                      />
                    ))}
                  </BarChart>
                </ResponsiveContainer>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 14,
                    marginTop: 16,
                  }}
                >
                  {[
                    {
                      skill: "Practical",
                      note: "Strongly maps to Engineering & Medical Science. These students prefer applied, lab-based, and field careers.",
                      color: "#f97316",
                    },
                    {
                      skill: "Analytical",
                      note: "High correlation with Medical Science, Engineering, and Commerce. Problem-solvers who excel in data-driven fields.",
                      color: "#22d3ee",
                    },
                    {
                      skill: "Creative",
                      note: "More evenly spread — notably high in Commerce, Social Science, and Engineering. Versatile creative thinkers.",
                      color: "#fb7185",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      style={{
                        background: "#0f1f3a",
                        border: `1px solid ${item.color}30`,
                        borderRadius: 10,
                        padding: "14px 12px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: item.color,
                          marginBottom: 6,
                        }}
                      >
                        {item.skill} Thinkers
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: "#94a3b8",
                          lineHeight: 1.6,
                        }}
                      >
                        {item.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
