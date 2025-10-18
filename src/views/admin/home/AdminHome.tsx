import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DollarSign, Users, CreditCard, Activity, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

// Sample data for the chart
const chartData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
  { name: 'Jun', revenue: 5500 },
]

function AdminHome() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <div className="relative">
        {/* The primary color is now a prominent background feature */}
        <div className="absolute top-0 left-0 w-full h-64 bg-primary rounded-b-3xl -z-10" />

        <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header text, now sits on the primary background for high contrast */}
          <div className="mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground">
              Good Morning, Admin!
            </h1>
            <p className="text-primary-foreground/80 mt-2">
              Here's your daily performance snapshot.
            </p>
          </div>

          {/* Key Metrics Grid with a modern, responsive layout - CORRECTED */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              title="Total Revenue"
              value="$45,231.89"
              change="+20.1%"
              icon={<DollarSign className="h-5 w-5 text-green-500" />}
            />
            <MetricCard
              title="Subscriptions"
              value="+2350"
              change="+180.1%"
              icon={<Users className="h-5 w-5 text-blue-500" />}
            />
            <MetricCard
              title="Sales"
              value="+12,234"
              change="+19%"
              icon={<CreditCard className="h-5 w-5 text-orange-500" />}
            />
            <MetricCard
              title="Active Now"
              value="+573"
              change="+201 since last hour"
              icon={<Activity className="h-5 w-5 text-pink-500" />}
            />
          </div>

          {/* Main Dashboard Content with an improved grid for better alignment - CORRECTED */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Chart */}
            <Card className="shadow-sm hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Revenue Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" />
                      <XAxis dataKey="name" stroke="hsl(var(--foreground))" />
                      <YAxis stroke="hsl(var(--foreground))" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          borderColor: 'hsl(var(--border))',
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={{ r: 4, fill: 'hsl(var(--primary))' }}
                        activeDot={{ r: 8, fill: 'hsl(var(--primary))' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-sm hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <ActivityItem user="John Doe" action="New user signed up" time="5m ago" />
                  <ActivityItem user="Product A" action="New sale recorded" time="1h ago" />
                  <ActivityItem user="Jane Smith" action="Subscription renewed" time="3h ago" />
                  <ActivityItem user="Mike Johnson" action="Support ticket opened" time="1d ago" />
                </div>
                <Button variant="outline" className="w-full mt-6">
                  View All Activity
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}

// Helper component for metric cards with a new "glassmorphism" style
type MetricCardProps = {
  title: string
  value: string
  change: string
  icon?: ReactNode
}

function MetricCard({ title, value, change, icon }: MetricCardProps) {
  return (
    <Card className="bg-card/60 backdrop-blur-sm border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1 flex items-center">
          <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
          {change}
        </p>
      </CardContent>
    </Card>
  )
}

// Helper component for activity items with primary color accent
type ActivityItemProps = {
  user: string
  action: string
  time: string
}

function ActivityItem({ user, action, time }: ActivityItemProps) {
  return (
    <div className="flex items-center space-x-4 group">
      <div className="w-10 h-10 bg-primary/10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
        {user.charAt(0)}
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">{action}</p>
        <p className="text-xs text-muted-foreground">{user}</p>
      </div>
      <p className="text-xs text-muted-foreground">{time}</p>
    </div>
  )
}

export default AdminHome