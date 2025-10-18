import {
  Calendar,
  Flag,
  Home,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  StickyNote,
} from 'lucide-react'
import { Sidebar, SidebarItem } from './SidebarLayout' // Renamed SidebarBase to Sidebar for clarity

// The AdminSidebar no longer needs to manage any state.
// It's now a clean, declarative component.
export default function AdminSidebar() {
  return (
    <Sidebar>
      <SidebarItem icon={<Home size={20} />} text="Home" to="user-home" />
      <SidebarItem
        icon={<LayoutDashboard size={20} />}
        text="Dashboard"
        to="user-dashboard"
      />
      <SidebarItem
        icon={<StickyNote size={20} />}
        text="Projects"
        to="user-projects"
        alert // The alert prop will show the notification dot
      />
      <SidebarItem
        icon={<Calendar size={20} />}
        text="Calendar"
        to="user-calendar" // Added 'to' prop for consistency
      />
      <SidebarItem
        icon={<Layers size={20} />}
        text="Tasks"
        to="user-tasks" // Added 'to' prop for consistency
      />
      <SidebarItem
        icon={<Flag size={20} />}
        text="Reporting"
        to="user-reporting" // Added 'to' prop for consistency
      />
      <hr className="my-3 dark:border-gray-700" /> {/* Added dark mode border */}
      <SidebarItem
        icon={<Settings size={20} />}
        text="Settings"
        to="user-settings" // Added 'to' prop for consistency
      />
      <SidebarItem
        icon={<LifeBuoy size={20} />}
        text="Help"
        to="user-help" // Added 'to' prop for consistency
      />
    </Sidebar>
  )
}