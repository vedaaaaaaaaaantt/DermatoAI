import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import UploadPanel from "./components/UploadPanel";
import ResultPanel from "./components/ResultPanel";

function StatCard({ label, value }) {
  return (
    <div className="bg-[#111318] rounded-2xl border border-white/[0.07] p-5">
      <p className="text-white/40 text-xs">{label}</p>
      <p className="text-white text-xl font-semibold mt-2">{value}</p>
    </div>
  );
}


import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function DashboardPage({ history }) {
  // scans over time
  const scanData = history.map((h, i) => ({
    name: `S${i + 1}`,
    scans: i + 1,
  }));

  // disease frequency
  const diseaseMap = {};
  history.forEach((h) => {
    diseaseMap[h.result] = (diseaseMap[h.result] || 0) + 1;
  });

  const diseaseData = Object.keys(diseaseMap).map((k) => ({
    name: k,
    value: diseaseMap[k],
  }));

  // confidence buckets
  const confidenceBuckets = [
    { name: "Low", value: 0 },
    { name: "Medium", value: 0 },
    { name: "High", value: 0 },
  ];

  history.forEach((h) => {
    if (h.confidence < 50) confidenceBuckets[0].value++;
    else if (h.confidence < 80) confidenceBuckets[1].value++;
    else confidenceBuckets[2].value++;
  });

  const COLORS = ["#ef4444", "#f59e0b", "#10b981"];

  return (
    <div className="space-y-6">

      {/* TOP STATS */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#111318] p-4 rounded-xl text-white">
          Total Scans: {history.length}
        </div>
        <div className="bg-[#111318] p-4 rounded-xl text-white">
          Unique Diseases: {Object.keys(diseaseMap).length}
        </div>
        <div className="bg-[#111318] p-4 rounded-xl text-white">
          Avg Confidence:{" "}
          {history.length
            ? Math.round(
                history.reduce((a, b) => a + b.confidence, 0) / history.length
              )
            : 0}
          %
        </div>
      </div>

      {/* LINE CHART */}
      <div className="bg-[#111318] p-4 rounded-xl">
        <h2 className="text-white mb-2">Scan Growth</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={scanData}>
            <XAxis dataKey="name" stroke="#888" />
            <YAxis stroke="#888" />
            <Tooltip />
            <Line type="monotone" dataKey="scans" stroke="#10b981" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* BAR + PIE */}
      <div className="grid grid-cols-2 gap-4">

        {/* BAR CHART */}
        <div className="bg-[#111318] p-4 rounded-xl">
          <h2 className="text-white mb-2">Disease Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={diseaseData}>
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Bar dataKey="value" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="bg-[#111318] p-4 rounded-xl">
          <h2 className="text-white mb-2">Confidence Levels</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={confidenceBuckets}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                label
              >
                {confidenceBuckets.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}


export default function App() {
  const [activeTab, setActiveTab] = useState("scan");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const normalize = (c) => (c > 1 ? c : c * 100);

  const handleAnalyze = async (file, patientName) => {
    setIsLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("patientName", patientName);

    try {
      const res = await axios.post("http://localhost:8000/predict", formData);

      const newEntry = {
        id: Date.now(),
        image: file.name,
        patientName: patientName || "Unknown",
        result: res.data.predicted_class,
        confidence: normalize(res.data.confidence),
        time: new Date().toLocaleString(),
      };

      setResult(res.data);
      setHistory((prev) => [newEntry, ...prev]);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    setResult(null);
  };

  return (
    <div className="flex h-screen bg-[#0d0f13]">

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 p-6">

        <Header activeTab={activeTab} />

        {/* DASHBOARD */}
        {activeTab === "dashboard" && (
          <DashboardPage history={history} />
        )}

        {/* SCAN */}
        {activeTab === "scan" && (
          <div className="grid grid-cols-2 gap-5">
            <UploadPanel onAnalyze={handleAnalyze} isLoading={isLoading} />
            <ResultPanel result={result} isLoading={isLoading} />
          </div>
        )}

        {/* HISTORY */}
        {activeTab === "history" && (
          <div className="bg-[#111318] p-5 rounded-2xl">
            <h2 className="text-white mb-4">Scan History</h2>

            {history.length === 0 ? (
              <p className="text-white/30">No scans yet</p>
            ) : (
              history.map((h) => (
                <div key={h.id} className="p-3 border border-white/10 rounded-xl mb-2">
                  <p className="text-white text-sm">
                    {h.patientName} → {h.result}
                  </p>
                  <p className="text-white/40 text-xs">
                    {h.image}
                  </p>
                  <p className="text-emerald-400 text-sm">
                    {Math.round(h.confidence)}%
                  </p>
                  <p className="text-white/20 text-xs">
                    {h.time}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === "settings" && (
          <div className="text-white">Settings Working</div>
        )}

        {/* ABOUT */}
        {activeTab === "about" && (
          <div className="text-white">
            <h2>Built By</h2>
            <p>Vedant Joshi</p>
            <p>Aradhya Dike</p>
            <p>Sanket Damale</p>
            <p>Rushikesh Kale</p>
          </div>
        )}

      </div>
    </div>
  );
}
