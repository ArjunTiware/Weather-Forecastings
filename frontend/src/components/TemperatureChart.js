import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

export default function TemperatureChart({ data }) {
  if (!data || !data.list) return null;

  // Prepare chart data - get one data point per day
  const chartData = [];
  const seenDates = new Set();

  data.list.forEach((item) => {
    const date = format(new Date(item.dt * 1000), 'yyyy-MM-dd');
    if (!seenDates.has(date) && chartData.length < 7) {
      seenDates.add(date);
      chartData.push({
        date: format(new Date(item.dt * 1000), 'EEE'),
        temp: Math.round(item.main.temp),
        fullDate: date
      });
    }
  });

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/60 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2 shadow-xl">
          <p className="text-white font-semibold">{payload[0].payload.date}</p>
          <p className="text-white text-lg">{payload[0].value}°C</p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass rounded-3xl p-6 shadow-2xl"
      data-testid="temperature-chart"
    >
      <h3 className="text-2xl font-semibold text-white mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
        Temperature Trend
      </h3>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%" minWidth={300} minHeight={200}>
          <LineChart data={chartData}>
            <XAxis
              dataKey="date"
              stroke="rgba(255, 255, 255, 0.5)"
              style={{ fontSize: '14px', fontFamily: 'Plus Jakarta Sans' }}
              tick={{ fill: 'rgba(255, 255, 255, 0.8)' }}
            />
            <YAxis
              stroke="rgba(255, 255, 255, 0.5)"
              style={{ fontSize: '14px', fontFamily: 'Plus Jakarta Sans' }}
              tick={{ fill: 'rgba(255, 255, 255, 0.8)' }}
              domain={['dataMin - 5', 'dataMax + 5']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="temp"
              stroke="#ffffff"
              strokeWidth={3}
              dot={{ fill: '#ffffff', strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, fill: '#FDB813' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}