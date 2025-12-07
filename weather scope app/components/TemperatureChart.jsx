
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  Label,
} from "recharts";

const TemperatureChart = ({ forecast }) => {
  // Prepare chart data
  const data = forecast.map(day => ({
    name: day.day,
    Day: day.tempDay,
    Night: day.tempNight,
  }));

  return (
    <div style={{ width: "100%", height: 250, marginTop: "20px" }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
          {/* Grid lines */}
          <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />

          {/* X Axis */}
          <XAxis dataKey="name" tick={{ fill: "#fff", fontSize: 12 }}>
            <Label value="Day of Week" offset={0} position="insideBottom" fill="#fff" />
          </XAxis>

          {/* Y Axis */}
          <YAxis tick={{ fill: "#fff", fontSize: 12 }} unit="°C" />

          {/* Tooltip */}
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.7)",
              border: "none",
              borderRadius: "8px",
              color: "#fff",
            }}
            itemStyle={{ color: "#fff" }}
          />

          {/* Legend */}
          <Legend verticalAlign="top" height={36} wrapperStyle={{ color: "#fff" }} />

          {/* Lines */}
          <Line
            type="monotone"
            dataKey="Day"
            stroke="#ff7300"
            strokeWidth={3}
            dot={{ r: 5 }}
            activeDot={{ r: 8 }}
          />
          <Line
            type="monotone"
            dataKey="Night"
            stroke="#387908"
            strokeWidth={3}
            dot={{ r: 5 }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TemperatureChart;
