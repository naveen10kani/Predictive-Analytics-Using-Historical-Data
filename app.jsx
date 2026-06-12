
import React, { useMemo, useState } from "react";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
    Legend,
} from "recharts";

export default function App() {
    const [tab, setTab] = useState("Overview");
    const [hoveredCard, setHoveredCard] = useState(null);

    const salesData = [
        { month: "Jan", sales: 46 },
        { month: "Feb", sales: 52 },
        { month: "Mar", sales: 57 },
        { month: "Apr", sales: 63 },
        { month: "May", sales: 68 },
        { month: "Jun", sales: 74 },
        { month: "Jul", sales: 79 },
        { month: "Aug", sales: 81 },
        { month: "Sep", sales: 88 },
        { month: "Oct", sales: 94 },
        { month: "Nov", sales: 99 },
        { month: "Dec", sales: 103 },
        { month: "Jan2", sales: 110 },
        { month: "Feb2", sales: 108 },
        { month: "Mar2", sales: 115 },
        { month: "Apr2", sales: 121 },
        { month: "May2", sales: 118 },
        { month: "Jun2", sales: 125 },
        { month: "Jul2", sales: 132 },
        { month: "Aug2", sales: 136 },
        { month: "Sep2", sales: 140 },
        { month: "Oct2", sales: 143 },
        { month: "Nov2", sales: 147 },
        { month: "Dec2", sales: 152 },
    ];

    const trendData = useMemo(() => {
        return salesData.map((d, i) => ({
            ...d,
            trend: (55 + i * 3.4).toFixed(1),
        }));
    }, []);

    const growthData = salesData.slice(1).map((item, idx) => {
        const prev = salesData[idx].sales;
        return {
            month: item.month,
            growth: (((item.sales - prev) / prev) * 100).toFixed(1),
        };
    });

    const forecast = [
        { month: "Jan3", regression: 156, movingAvg: 153, exp: 155 },
        { month: "Feb3", regression: 160, movingAvg: 156, exp: 158 },
        { month: "Mar3", regression: 164, movingAvg: 159, exp: 162 },
        { month: "Apr3", regression: 168, movingAvg: 162, exp: 165 },
    ];

    const metrics = [
        {
            title: "Avg Monthly Sales",
            value: "103.5",
            sub: "units/month",
        },
        {
            title: "Monthly Growth",
            value: "+4.1",
            sub: "trend slope",
        },
        {
            title: "Model RMSE",
            value: "1.8",
            sub: "error",
        },
        {
            title: "R² Score",
            value: "99.2%",
            sub: "variance explained",
        },
    ];

    return (
        <div
            style={{
                background:
                    "linear-gradient(135deg, #fffdf5 0%, #f8f0da 45%, #f2df9d 100%)",
                minHeight: "100vh",
                width: "100vw",
                maxWidth: "1400px",
                margin: "0 auto",
                color: "#5a3b11",
                padding: 14,
                boxSizing: "border-box",
                fontFamily: "Arial",
                fontSize: 13,
            }}
        >
            <h1 style={{ marginBottom: 8, color: "#7a571e", fontSize: 30 }}>
                Predictive Analytics Dashboard
            </h1>

            <p style={{ color: "#8c6a2e", marginBottom: 18, lineHeight: 1.4 }}>
                Interactive predictive modeling using regression, moving average and
                exponential smoothing.
            </p>

            <div style={{ display: "flex", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
                {["Overview", "Forecast", "Regression", "Model Evaluation"].map(
                    (item) => (
                        <button
                            key={item}
                            onClick={() => setTab(item)}
                            style={{
                                padding: "10px 16px",
                                background:
                                    tab === item
                                        ? "linear-gradient(135deg, #d4af37, #ffd966)"
                                        : "#fff5e1",
                                color: tab === item ? "#3c2f14" : "#7a5d22",
                                border: tab === item ? "1px solid #b0891b" : "1px solid #e6c28c",
                                borderRadius: 10,
                                cursor: "pointer",
                                boxShadow:
                                    tab === item
                                        ? "0 8px 22px rgba(212, 175, 55, 0.25)"
                                        : "0 4px 12px rgba(174, 132, 44, 0.12)",
                                transition: "transform 140ms ease, box-shadow 140ms ease, background 140ms ease",
                                transform: tab === item ? "translateY(-1px)" : "translateY(0)",
                            }}
                        >
                            {item}
                        </button>
                    )
                )}
            </div>

            {tab === "Overview" && (
                <>
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                            gap: 16,
                            marginBottom: 18,
                        }}
                    >
                        {metrics.map((m, index) => (
                            <div
                                key={m.title}
                                onMouseEnter={() => setHoveredCard(index)}
                                onMouseLeave={() => setHoveredCard(null)}
                                style={{
                                    background:
                                        "linear-gradient(135deg, #fff8eb 0%, #f9ecd2 45%, #f4e3b1 100%)",
                                    padding: 16,
                                    borderRadius: 14,
                                    border: "1px solid #ecd59a",
                                    boxShadow:
                                        hoveredCard === index
                                            ? "0 14px 28px rgba(212, 175, 55, 0.25)"
                                            : "0 8px 20px rgba(161, 121, 27, 0.18)",
                                    transform: hoveredCard === index ? "translateY(-4px)" : "translateY(0)",
                                    transition: "transform 160ms ease, box-shadow 160ms ease",
                                }}
                            >
                                <h3 style={{ color: "#7a5d22", marginBottom: 6 }}>{m.title}</h3>
                                <h1 style={{ color: "#5e4314", margin: 0, fontSize: 30 }}>{m.value}</h1>
                                <p style={{ color: "#946f29", marginTop: 6 }}>{m.sub}</p>
                            </div>
                        ))}
                    </div>

                    <div
                        style={{
                            background: "#fff7e2",
                            padding: 14,
                            borderRadius: 12,
                            marginBottom: 14,
                        }}
                    >
                        <h2 style={{ color: "#7a571e" }}>Historical Data</h2>

                        <ResponsiveContainer width="100%" height={260}>
                            <LineChart data={trendData}>
                                <CartesianGrid stroke="#e5c78a" strokeDasharray="4 4" />
                                <XAxis dataKey="month" tick={{ fill: "#7a5d22" }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: "#7a5d22" }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: "#fff9ea", border: "1px solid #d8b56a", color: "#4b3812" }} />
                                <Legend wrapperStyle={{ color: "#7a5d22" }} />
                                <Line type="monotone" dataKey="sales" stroke="#b78f04" strokeWidth={3} dot={{ r: 4, fill: "#b78f04" }} />
                                <Line type="monotone" dataKey="trend" stroke="#f59e0b" strokeWidth={3} dot={{ r: 3, fill: "#f59e0b" }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 14,
                        }}
                    >
                        <div
                            style={{
                                background: "#fff7e2",
                                padding: 14,
                                borderRadius: 12,
                            }}
                        >
                            <h2 style={{ color: "#7a571e" }}>Distribution</h2>

                            <ResponsiveContainer width="100%" height={210}>
                                <BarChart
                                    data={[
                                        { range: "40-59", count: 4 },
                                        { range: "60-79", count: 8 },
                                        { range: "80-99", count: 6 },
                                        { range: "100+", count: 6 },
                                    ]}
                                >
                                    <XAxis dataKey="range" tick={{ fill: "#7a5d22" }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fill: "#7a5d22" }} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: "#fff9ea", border: "1px solid #d8b56a", color: "#4b3812" }} />
                                    <Bar dataKey="count" fill="#d2a45a" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        <div
                            style={{
                                background: "#fff7e2",
                                padding: 14,
                                borderRadius: 12,
                            }}
                        >
                            <h2 style={{ color: "#7a571e" }}>Month-over-Month Growth %</h2>

                            <ResponsiveContainer width="100%" height={210}>
                                <BarChart data={growthData}>
                                    <XAxis dataKey="month" tick={{ fill: "#7a5d22" }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fill: "#7a5d22" }} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: "#fff9ea", border: "1px solid #d8b56a", color: "#4b3812" }} />
                                    <Bar dataKey="growth" fill="#c38313" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </>
            )}

            {tab === "Forecast" && (
                <div
                    style={{
                        background: "#fff7e2",
                        padding: 14,
                        borderRadius: 12,
                    }}
                >
                    <h2 style={{ color: "#7a571e" }}>4-Month Forecast</h2>

                    <ResponsiveContainer width="100%" height={280}>
                        <LineChart data={forecast}>
                            <CartesianGrid stroke="#e5c78a" strokeDasharray="4 4" />
                            <XAxis dataKey="month" tick={{ fill: "#7a5d22" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "#7a5d22" }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: "#fff9ea", border: "1px solid #d8b56a", color: "#4b3812" }} />
                            <Legend wrapperStyle={{ color: "#7a5d22" }} />
                            <Line dataKey="regression" stroke="#b78f04" strokeWidth={3} />
                            <Line dataKey="movingAvg" stroke="#d4a223" strokeWidth={3} />
                            <Line dataKey="exp" stroke="#f59e0b" strokeWidth={3} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}

            {tab === "Regression" && (
                <div
                    style={{
                        background: "#fff7e2",
                        padding: 14,
                        borderRadius: 12,
                    }}
                >
                    <h2 style={{ color: "#7a571e" }}>Regression Analysis</h2>

                    <p style={{ color: "#8c6a2e" }}>Slope: 3.4</p>
                    <p style={{ color: "#8c6a2e" }}>Intercept: 55</p>
                    <p style={{ color: "#8c6a2e" }}>R²: 98.9%</p>

                    <ResponsiveContainer width="100%" height={280}>
                        <LineChart data={trendData}>
                            <CartesianGrid stroke="#e5c78a" strokeDasharray="4 4" />
                            <XAxis dataKey="month" tick={{ fill: "#7a5d22" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "#7a5d22" }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: "#fff9ea", border: "1px solid #d8b56a", color: "#4b3812" }} />
                            <Line dataKey="sales" stroke="#b78f04" strokeWidth={3} />
                            <Line dataKey="trend" stroke="#f59e0b" strokeWidth={3} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}

            {tab === "Model Evaluation" && (
                <div
                    style={{
                        background: "#fff7e2",
                        padding: 14,
                        borderRadius: 12,
                    }}
                >
                    <h2 style={{ color: "#7a571e" }}>Model Comparison</h2>

                    <table
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            color: "#5a3b11",
                        }}
                    >
                        <thead>
                            <tr>
                                <th style={{ color: "#8c6a2e", padding: "10px", borderBottom: "1px solid #d8b56a" }}>Model</th>
                                <th style={{ color: "#8c6a2e", padding: "10px", borderBottom: "1px solid #d8b56a" }}>RMSE</th>
                                <th style={{ color: "#8c6a2e", padding: "10px", borderBottom: "1px solid #d8b56a" }}>MAE</th>
                                <th style={{ color: "#8c6a2e", padding: "10px", borderBottom: "1px solid #d8b56a" }}>R²</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>Linear Regression</td>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>1.8</td>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>1.4</td>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>99.2%</td>
                            </tr>

                            <tr>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>Moving Average</td>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>3.5</td>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>2.6</td>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>95.3%</td>
                            </tr>

                            <tr>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>Exp Smoothing</td>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>2.2</td>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>1.9</td>
                                <td style={{ padding: "10px", borderBottom: "1px solid #ecd59a" }}>97.4%</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}