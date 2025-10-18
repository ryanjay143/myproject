// 1. Import the new CSS file at the top
import './AdminCalendar.css'

// CORRECTED: Import 'Navigate' instead of 'NavigateAction'
import { Calendar, momentLocalizer, Navigate, type View } from 'react-big-calendar'
import moment from 'moment'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PlusCircle, ChevronLeft, ChevronRight } from 'lucide-react'

// 2. Setup the localizer for the calendar
const localizer = momentLocalizer(moment)

// 3. Create some dummy event data
const events = [
  {
    start: moment().toDate(),
    end: moment().add(1, 'hours').toDate(),
    title: 'Team Standup',
  },
  {
    start: moment().add(1, 'day').toDate(),
    end: moment().add(1, 'day').add(2, 'hours').toDate(),
    title: 'Design Review',
  },
  {
    start: moment('2025-11-10').toDate(),
    end: moment('2025-11-12').toDate(),
    title: 'Project Alpha Deadline',
  },
]

// --- Custom Toolbar Component ---
interface CustomToolbarProps {
  label: string;
  view: View;
  views: View[];
  // CORRECTED: The type for onNavigate is simpler; we let TypeScript infer the details
  // accept any runtime shape — react-big-calendar will handle it
  onNavigate: (action: any, date?: Date) => void;
  onView: (view: View) => void;
}

function CustomCalendarToolbar({ label, view, views, onNavigate, onView }: CustomToolbarProps) {
  
  // --- Functions now use the 'Navigate' object ---
  const goToToday = () => {
    onNavigate(Navigate.TODAY, new Date());
  };

  const goToBack = () => {
    onNavigate(Navigate.PREV, new Date());
  };

  const goToNext = () => {
    onNavigate(Navigate.NEXT, new Date());
  };

  const changeView = (newView: View) => {
    onView(newView);
  };
  
  return (
    <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Left side: Navigation */}
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={goToToday}>Today</Button>
        <div className="flex items-center">
          <Button variant="outline" size="icon" onClick={goToBack}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={goToNext}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <h2 className="text-xl font-semibold text-foreground ml-4">
          {label}
        </h2>
      </div>

      {/* Right side: View Switcher */}
      <div className="flex items-center gap-2 rounded-md bg-muted p-1">
        {(views as string[]).map((viewName) => (
          <Button
            key={viewName}
            // CORRECTED: The 'primary' variant is called 'default'
            variant={view === viewName ? 'default' : 'ghost'}
            onClick={() => changeView(viewName as View)}
            className="capitalize"
          >
            {viewName}
          </Button>
        ))}
      </div>
    </div>
  );
}


function AdminCalendar() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground tracking-tight">
              Calendar
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Manage your schedule, events, and deadlines.
            </p>
          </div>
          <Button size="lg" className="mt-4 sm:mt-0 group">
            <PlusCircle className="h-5 w-5 mr-2 group-hover:rotate-90 transition-transform" />
            Add New Event
          </Button>
        </div>

        {/* Calendar Card */}
        <Card className="shadow-lg">
          <CardContent className="p-4 sm:p-6">
            <div className="h-[800px]">
              <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: '100%' }}
                views={['month', 'week', 'day', 'agenda']}
                components={{
                  toolbar: CustomCalendarToolbar,
                }}
              />
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

export default AdminCalendar