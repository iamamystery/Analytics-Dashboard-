'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowUpRight, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatDate, formatNumber } from '@/lib/utils';

interface ActivityItem {
  id: string;
  type: 'revenue' | 'users' | 'conversion' | 'session';
  description: string;
  value: number;
  timestamp: string;
}

const activityIcons = {
  revenue: DollarSign,
  users: Users,
  conversion: TrendingUp,
  session: Activity,
};

const activityColors = {
  revenue: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
  users: 'text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30',
  conversion: 'text-amber-500 bg-amber-100 dark:bg-amber-900/30',
  session: 'text-violet-500 bg-violet-100 dark:bg-violet-900/30',
};

export function RecentActivity() {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const response = await fetch('/api/analytics/activity');
      if (response.ok) {
        const result = await response.json();
        setActivities(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch activity:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest updates and events</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-4 animate-pulse">
                <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700" />
                <div className="flex-1 h-10 bg-slate-200 dark:bg-slate-700 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {activities.map((activity, index) => {
              const Icon = activityIcons[activity.type];
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${activityColors[activity.type]}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {activity.description}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {formatDate(activity.timestamp, { format: 'relative' })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {activity.type === 'revenue'
                        ? formatCurrency(activity.value)
                        : formatNumber(activity.value)}
                    </p>
                    <ArrowUpRight className="h-4 w-4 text-emerald-500 inline ml-1" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
