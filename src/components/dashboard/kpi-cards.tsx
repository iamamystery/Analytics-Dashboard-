'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Activity } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency, formatNumber, calculatePercentageChange } from '@/lib/utils';

interface KPIData {
  revenue: { current: number; previous: number; change: number };
  users: { current: number; previous: number; change: number };
  conversions: { current: number; previous: number; change: number };
  sessions: { current: number; previous: number; change: number };
}

const kpiConfig = {
  revenue: { label: 'Total Revenue', icon: DollarSign, color: 'blue', prefix: '$' },
  users: { label: 'Active Users', icon: Users, color: 'emerald', suffix: '' },
  conversions: { label: 'Conversions', icon: ShoppingCart, color: 'amber', suffix: '' },
  sessions: { label: 'Sessions', icon: Activity, color: 'violet', suffix: '' },
};

export function KPICards() {
  const [data, setData] = useState<KPIData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchKPIData();
  }, []);

  const fetchKPIData = async () => {
    try {
      const response = await fetch('/api/analytics/kpi');
      if (response.ok) {
        const result = await response.json();
        setData(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch KPI data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !data) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-8 w-24 bg-slate-200 rounded dark:bg-slate-700" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const kpis = [
    { key: 'revenue', data: data.revenue },
    { key: 'users', data: data.users },
    { key: 'conversions', data: data.conversions },
    { key: 'sessions', data: data.sessions },
  ] as const;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi, index) => {
        const config = kpiConfig[kpi.key];
        const Icon = config.icon;
        const isPositive = kpi.data.change >= 0;

        return (
          <motion.div
            key={kpi.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
          >
            <Card className="relative overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {config.label}
                    </p>
                    <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
                      {kpi.key === 'revenue'
                        ? formatCurrency(kpi.data.current)
                        : formatNumber(kpi.data.current, { compact: true })}
                    </p>
                    <div className="mt-2 flex items-center gap-1">
                      {isPositive ? (
                        <TrendingUp className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-500" />
                      )}
                      <span
                        className={`text-sm font-medium ${
                          isPositive ? 'text-emerald-500' : 'text-red-500'
                        }`}
                      >
                        {Math.abs(kpi.data.change).toFixed(1)}%
                      </span>
                      <span className="text-sm text-slate-400">vs last period</span>
                    </div>
                  </div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-${config.color}-100 dark:bg-${config.color}-900/30`}
                  >
                    <Icon className={`h-6 w-6 text-${config.color}-600 dark:text-${config.color}-400`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
