'use client';

import { motion } from 'framer-motion';
import { BarChart3, Sparkles, FileText, Database, Settings, Users } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const placeholders = [
  {
    title: 'Analytics',
    description: 'Advanced analytics with custom reports and deep insights',
    icon: BarChart3,
    color: 'blue',
    path: '/analytics',
  },
  {
    title: 'Predictions',
    description: 'AI-powered forecasting and trend analysis',
    icon: Sparkles,
    color: 'violet',
    path: '/predictions',
  },
  {
    title: 'Reports',
    description: 'Automated report generation and scheduling',
    icon: FileText,
    color: 'amber',
    path: '/reports',
  },
  {
    title: 'Data Sources',
    description: 'Manage CSV uploads and API integrations',
    icon: Database,
    color: 'emerald',
    path: '/data-sources',
  },
  {
    title: 'Team Management',
    description: 'User roles, permissions, and collaboration',
    icon: Users,
    color: 'pink',
    path: '/team',
  },
  {
    title: 'Settings',
    description: 'Account settings, preferences, and integrations',
    icon: Settings,
    color: 'slate',
    path: '/settings',
  },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent dark:from-white dark:to-slate-300">
          Advanced Analytics
        </h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Deep dive into your data with custom analytics
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {placeholders.slice(0, 3).map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-${item.color}-100 dark:bg-${item.color}-900/30`}>
                    <Icon className={`h-6 w-6 text-${item.color}-600 dark:text-${item.color}-400`} />
                  </div>
                  <CardTitle className="mt-4">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Card className="p-8 text-center">
        <BarChart3 className="mx-auto h-16 w-16 text-slate-300 dark:text-slate-700" />
        <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
          Advanced Analytics Module
        </h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          This module is being developed. It will include custom report builders, 
          funnel analysis, cohort analysis, and advanced filtering capabilities.
        </p>
      </Card>
    </div>
  );
}
