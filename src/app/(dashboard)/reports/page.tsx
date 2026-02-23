'use client';

import { motion } from 'framer-motion';
import { FileText, Download, Calendar, Clock, CheckCircle, Plus, FileSpreadsheet, FileCode } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const reports = [
  {
    id: 1,
    name: 'Monthly Revenue Report',
    description: 'Comprehensive revenue analysis for the past month',
    format: 'PDF',
    status: 'completed',
    generatedAt: '2026-02-15',
    size: '2.4 MB',
  },
  {
    id: 2,
    name: 'Weekly User Analytics',
    description: 'User engagement and growth metrics',
    format: 'CSV',
    status: 'completed',
    generatedAt: '2026-02-14',
    size: '1.1 MB',
  },
  {
    id: 3,
    name: 'Q1 Performance Summary',
    description: 'Quarterly performance overview and KPIs',
    format: 'PDF',
    status: 'generating',
    generatedAt: null,
    size: null,
  },
];

const scheduledReports = [
  {
    name: 'Daily Revenue Report',
    schedule: 'Daily at 8:00 AM',
    format: 'PDF',
    recipients: 3,
  },
  {
    name: 'Weekly Analytics Summary',
    schedule: 'Monday at 9:00 AM',
    format: 'CSV',
    recipients: 5,
  },
];

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent dark:from-white dark:to-slate-300">
            Reports
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Generate and schedule automated reports
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Report
        </Button>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Recent Reports
          </h2>
          <div className="space-y-4">
            {reports.map((report, index) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          report.format === 'PDF' ? 'bg-red-100 dark:bg-red-900/30' : 'bg-emerald-100 dark:bg-emerald-900/30'
                        }`}>
                          {report.format === 'PDF' ? (
                            <FileText className="h-5 w-5 text-red-600 dark:text-red-400" />
                          ) : (
                            <FileSpreadsheet className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-slate-100">
                            {report.name}
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            {report.description}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant={report.status === 'completed' ? 'success' : 'warning'}>
                              {report.status}
                            </Badge>
                            {report.size && (
                              <span className="text-xs text-slate-400">{report.size}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      {report.status === 'completed' && (
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Scheduled Reports
          </h2>
          <Card>
            <CardContent className="p-4 space-y-4">
              {scheduledReports.map((scheduled, index) => (
                <motion.div
                  key={scheduled.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50"
                >
                  <Clock className="h-5 w-5 text-slate-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 dark:text-slate-100">
                      {scheduled.name}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {scheduled.schedule}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary">{scheduled.format}</Badge>
                      <span className="text-xs text-slate-400">
                        {scheduled.recipients} recipients
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
              <Button variant="outline" className="w-full gap-2">
                <Plus className="h-4 w-4" />
                Schedule Report
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
