'use client';

import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatNumber } from '@/lib/utils';

interface TrafficData {
  source: string;
  value: number;
  color: string;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export function TrafficSourcesChart() {
  const [data, setData] = useState<TrafficData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrafficData();
  }, []);

  const fetchTrafficData = async () => {
    try {
      const response = await fetch('/api/analytics/traffic-sources');
      if (response.ok) {
        const result = await response.json();
        setData(result.data.map((item: TrafficData, index: number) => ({
          ...item,
          color: COLORS[index % COLORS.length],
        })));
      }
    } catch (error) {
      console.error('Failed to fetch traffic data:', error);
    } finally {
      setLoading(false);
    }
  };

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Traffic Sources</CardTitle>
        <CardDescription>Distribution by source</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="h-[300px] animate-pulse bg-slate-100 dark:bg-slate-800 rounded" />
        ) : (
          <>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload as TrafficData;
                      const percentage = ((data.value / total) * 100).toFixed(1);
                      return (
                        <div className="glass p-3 rounded-lg border-0">
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100 capitalize">
                            {data.source}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {formatNumber(data.value)} ({percentage}%)
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {data.map((item) => {
                const percentage = ((item.value / total) * 100).toFixed(1);
                return (
                  <div key={item.source} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm capitalize text-slate-600 dark:text-slate-400">
                        {item.source}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {percentage}%
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
