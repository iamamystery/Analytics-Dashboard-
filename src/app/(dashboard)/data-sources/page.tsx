'use client';

import { motion } from 'framer-motion';
import { Database, Upload, Link as LinkIcon, FileSpreadsheet, Plus, Cloud, Server } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const dataSources = [
  {
    id: 1,
    name: 'Sales CSV Upload',
    type: 'CSV',
    status: 'active',
    lastSync: '2 hours ago',
    records: 15420,
  },
  {
    id: 2,
    name: 'Google Analytics API',
    type: 'API',
    status: 'active',
    lastSync: '15 minutes ago',
    records: 89345,
  },
  {
    id: 3,
    name: 'Customer Database',
    type: 'API',
    status: 'error',
    lastSync: '3 days ago',
    records: 5210,
  },
];

const integrations = [
  { name: 'Google Analytics', icon: Cloud, color: 'blue' },
  { name: 'Stripe', icon: Server, color: 'violet' },
  { name: 'Salesforce', icon: Cloud, color: 'blue' },
  { name: 'PostgreSQL', icon: Database, color: 'emerald' },
];

export default function DataSourcesPage() {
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
            Data Sources
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Manage your data connections and imports
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Source
        </Button>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Connected Sources
          </h2>
          <div className="space-y-4">
            {dataSources.map((source, index) => (
              <motion.div
                key={source.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                          source.type === 'CSV' 
                            ? 'bg-emerald-100 dark:bg-emerald-900/30' 
                            : 'bg-blue-100 dark:bg-blue-900/30'
                        }`}>
                          {source.type === 'CSV' ? (
                            <FileSpreadsheet className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <LinkIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-slate-100">
                            {source.name}
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            {source.records.toLocaleString()} records
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant={source.status === 'active' ? 'success' : 'destructive'}>
                              {source.status}
                            </Badge>
                            <span className="text-xs text-slate-400">
                              Last sync: {source.lastSync}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Configure
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Available Integrations
          </h2>
          <Card>
            <CardContent className="p-4 space-y-4">
              {integrations.map((integration, index) => {
                const Icon = integration.icon;
                return (
                  <motion.div
                    key={integration.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50"
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-${integration.color}-100 dark:bg-${integration.color}-900/30`}>
                      <Icon className={`h-5 w-5 text-${integration.color}-600 dark:text-${integration.color}-400`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        {integration.name}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      Connect
                    </Button>
                  </motion.div>
                );
              })}
              <Button variant="outline" className="w-full gap-2">
                <Upload className="h-4 w-4" />
                Upload CSV
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
