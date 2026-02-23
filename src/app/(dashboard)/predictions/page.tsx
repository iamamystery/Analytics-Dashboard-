'use client';

import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Brain, LineChart, Target, Zap } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const predictions = [
  {
    title: 'Revenue Forecast',
    description: 'AI-powered 30-day revenue prediction with 95% confidence',
    icon: TrendingUp,
    confidence: 95,
    trend: '+12.5%',
    color: 'blue',
  },
  {
    title: 'User Growth Prediction',
    description: 'Predicted user acquisition for next quarter',
    icon: LineChart,
    confidence: 88,
    trend: '+8.3%',
    color: 'emerald',
  },
  {
    title: 'Conversion Optimization',
    description: 'ML-based conversion rate improvements',
    icon: Target,
    confidence: 92,
    trend: '+15.2%',
    color: 'amber',
  },
  {
    title: 'Churn Risk Analysis',
    description: 'Identify at-risk customers before they churn',
    icon: Zap,
    confidence: 87,
    trend: '-5.1%',
    color: 'red',
  },
];

export default function PredictionsPage() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-violet-600 shadow-lg shadow-violet-500/30">
          <Brain className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent dark:from-white dark:to-slate-300">
            AI Predictions
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Machine learning powered forecasts and insights
          </p>
        </div>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {predictions.map((prediction, index) => {
          const Icon = prediction.icon;
          return (
            <motion.div
              key={prediction.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow border-l-4" style={{ borderLeftColor: `var(--${prediction.color}-500)` }}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-${prediction.color}-100 dark:bg-${prediction.color}-900/30`}>
                      <Icon className={`h-6 w-6 text-${prediction.color}-600 dark:text-${prediction.color}-400`} />
                    </div>
                    <Badge variant={prediction.trend.startsWith('+') ? 'success' : 'destructive'}>
                      {prediction.trend}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4">{prediction.title}</CardTitle>
                  <CardDescription>{prediction.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-violet-500" />
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {prediction.confidence}% confidence
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Card className="p-8 text-center bg-gradient-to-br from-violet-50 to-blue-50 dark:from-violet-950/20 dark:to-blue-950/20">
        <Brain className="mx-auto h-16 w-16 text-violet-400" />
        <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
          AI Models Training
        </h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Our machine learning models analyze your historical data to provide accurate 
          predictions. The more data you have, the better the predictions become.
        </p>
      </Card>
    </div>
  );
}
