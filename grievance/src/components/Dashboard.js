import React from "react";
import {
  PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

export default function Dashboard({ lastResult }) {
  if (!lastResult || !lastResult.department) {
    return (
      <div className="card">
        <h3>No grievance submitted yet</h3>
      </div>
    );
  }

  // Example data visualization
  const data = [
    { name: "Facilities", value: lastResult.department === "Facilities" ? 1 : 0 },
    { name: "Accounts", value: lastResult.department === "Accounts" ? 1 : 0 },
    { name: "Maintenance", value: lastResult.department === "Maintenance" ? 1 : 0 },
    { name: "IT", value: lastResult.department === "IT" ? 1 : 0 },
    { name: "Technical", value: lastResult.department === "Technical" ? 1 : 0 },
  ];

  const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444", "#3b82f6"];

  return (
    <div className="dashboard-container">
      <h2 className="text-xl font-semibold mb-4">
        Grievance Analysis Result
      </h2>

      <div className="result-card">
        <p><b>Predicted Department:</b> {lastResult.department}</p>
      </div>

      <div className="chart-section" style={{ marginTop: 30 }}>
        <h4>Department Visualization</h4>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" outerRadius={120}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <h4 style={{ marginTop: 20 }}>Bar Distribution</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
  
}

