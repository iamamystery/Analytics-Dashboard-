'use client';

import { motion } from 'framer-motion';
import { Users, UserPlus, Crown, Shield, Eye, Mail, MoreHorizontal } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getInitials } from '@/lib/utils';

const teamMembers = [
  {
    id: 1,
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@analytics.com',
    role: 'ADMIN',
    status: 'active',
    lastActive: 'Now',
    avatar: null,
  },
  {
    id: 2,
    firstName: 'Manager',
    lastName: 'User',
    email: 'manager@analytics.com',
    role: 'MANAGER',
    status: 'active',
    lastActive: '2 hours ago',
    avatar: null,
  },
  {
    id: 3,
    firstName: 'Viewer',
    lastName: 'User',
    email: 'viewer@analytics.com',
    role: 'VIEWER',
    status: 'active',
    lastActive: '1 day ago',
    avatar: null,
  },
  {
    id: 4,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    role: 'MANAGER',
    status: 'inactive',
    lastActive: '2 weeks ago',
    avatar: null,
  },
];

const roleIcons = {
  ADMIN: Crown,
  MANAGER: Shield,
  VIEWER: Eye,
};

const roleColors = {
  ADMIN: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  MANAGER: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  VIEWER: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

export default function TeamPage() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-lg shadow-indigo-500/30">
            <Users className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent dark:from-white dark:to-slate-300">
              Team Management
            </h1>
            <p className="mt-1 text-slate-500 dark:text-slate-400">
              Manage team members and their permissions
            </p>
          </div>
        </div>
        <Button className="gap-2">
          <UserPlus className="h-4 w-4" />
          Invite Member
        </Button>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-4">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Role Distribution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { role: 'Admin', count: 1, color: 'bg-purple-500' },
              { role: 'Manager', count: 2, color: 'bg-blue-500' },
              { role: 'Viewer', count: 1, color: 'bg-slate-500' },
            ].map((item) => (
              <div key={item.role} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`h-3 w-3 rounded-full ${item.color}`} />
                  <span className="text-sm text-slate-600 dark:text-slate-400">{item.role}</span>
                </div>
                <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {item.count}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
            <CardDescription>
              {teamMembers.length} members in your team
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamMembers.map((member, index) => {
                const RoleIcon = roleIcons[member.role as keyof typeof roleIcons];
                return (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white font-medium text-sm">
                        {getInitials(member.firstName, member.lastName)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {member.firstName} {member.lastName}
                        </p>
                        <div className="flex items-center gap-2">
                          <Mail className="h-3 w-3 text-slate-400" />
                          <span className="text-sm text-slate-500 dark:text-slate-400">
                            {member.email}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={roleColors[member.role as keyof typeof roleColors]}>
                        <RoleIcon className="h-3 w-3 mr-1" />
                        {member.role}
                      </Badge>
                      <Badge variant={member.status === 'active' ? 'success' : 'secondary'}>
                        {member.status}
                      </Badge>
                      <span className="text-xs text-slate-400 w-20 text-right">
                        {member.lastActive}
                      </span>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
