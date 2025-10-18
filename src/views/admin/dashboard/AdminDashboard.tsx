import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Settings, BarChart2, Bell } from 'lucide-react'
import type { ReactNode } from 'react'

function Dashboard() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <div className="relative">
        {/* Consistent header background with AdminHome */}
        <div className="absolute top-0 left-0 w-full h-64 bg-primary rounded-b-3xl -z-10" />

        <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header text with high contrast */}
          <div className="mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground">
              Welcome to Your Dashboard
            </h1>
            <p className="text-primary-foreground/80 mt-2">
              Here's a quick overview of your application.
            </p>
          </div>

          {/* Main content in a card for a premium feel */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 mb-8">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Getting Started</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center text-center p-8">
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Explore Your Application
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
                  This is your main content area where you can manage your data, view analytics, and configure settings. Click the button below to start.
                </p>
                <Button size="lg" className="group">
                  Start Exploring <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions Grid - CORRECTED a single-column layout on mobile and a three-column layout on medium screens and larger.*/}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ActionCard
              title="View Analytics"
              description="Check out the latest performance metrics."
              icon={<BarChart2 className="h-8 w-8 text-blue-500" />}
            />
            <ActionCard
              title="Manage Settings"
              description="Customize your application preferences."
              icon={<Settings className="h-8 w-8 text-orange-500" />}
            />
            <ActionCard
              title="Notifications"
              description="See your latest alerts and updates."
              icon={<Bell className="h-8 w-8 text-pink-500" />}
            />
          </div>
        </main>
      </div>
    </div>
  )
}

// Helper component for quick action cards
type ActionCardProps = {
  title: string
  description: string
  icon?: ReactNode
}

function ActionCard({ title, description, icon }: ActionCardProps) {
  return (
    <Card className="bg-card/60 backdrop-blur-sm border-border/20 shadow-lg hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="space-y-2">
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {icon}
      </CardHeader>
      <CardContent>
        <Button className='bg-primary' size="sm">
          Go <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}

export default Dashboard