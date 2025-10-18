import { ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react'
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react'
import { NavLink } from 'react-router-dom'

// Re-exporting for easy use in other files
export { SidebarItem }

// --- Dummy BrandLogo Component ---
function BrandLogo({ expanded }: { expanded: boolean }) {
  return (
    <div className="flex items-center gap-3">
      {/* The SVG Logo */}
      <svg
        className="h-8 w-auto text-primary-foreground flex-shrink-0"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50 0C22.3858 0 0 22.3858 0 50C0 77.6142 22.3858 100 50 100V0Z"
          fill="currentColor"
          opacity="0.6"
        />
        <path
          d="M50 0C77.6142 0 100 22.3858 100 50C100 77.6142 77.6142 100 50 100V0Z"
          fill="currentColor"
        />
      </svg>
      {/* The Brand Name Text */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          expanded ? 'w-40' : 'w-0'
        }`}
      >
        <h2 className="font-bold text-lg text-primary-foreground whitespace-nowrap">
          RR Web Solution
        </h2>
      </div>
    </div>
  )
}

type SidebarContextType = { expanded: boolean }
const SidebarContext = createContext<SidebarContextType>({ expanded: true })

export interface SidebarProps {
  children: ReactNode
}

// The main Sidebar component
export function Sidebar({ children }: SidebarProps) {
  const [expanded, setExpanded] = useState(true)

  useEffect(() => {
    const handleResize = () => {
      setExpanded(window.innerWidth >= 1024)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <aside className="h-screen sticky top-0">
      <nav className="h-full flex flex-col bg-gradient-to-b from-primary via-primary/95 to-primary/90 border-r border-primary/40 shadow-xl">
        {/* Sidebar Header */}
        <div className="p-4 pb-2 flex justify-between items-center">
          <BrandLogo expanded={expanded} />
          <button
            onClick={() => setExpanded((curr) => !curr)}
            className="p-1.5 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground"
            aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            {expanded ? <ChevronLeft /> : <ChevronRight />}
          </button>
        </div>

        {/* CORRECTED: The list wrapper now handles scrolling perfectly */}
        <SidebarContext.Provider value={{ expanded }}>
          <div className="flex-1 min-h-0 overflow-y-auto px-3 mt-4">
            <ul className="space-y-0.5">{children}</ul>
          </div>
        </SidebarContext.Provider>

        {/* Sidebar Footer */}
        <div className="border-t border-primary/40 flex p-3">
          <img
            src="https://ui-avatars.com/api/?background=ffedd5&color=f97316&bold=true"
            alt="User Avatar"
            className="w-10 h-10 rounded-md"
          />
          <div
            className={`
              flex justify-between items-center
              overflow-hidden transition-all duration-300 ${expanded ? 'w-52 ml-3' : 'w-0'}
            `}
          >
            <div className="leading-4">
              <h4 className="font-semibold text-primary-foreground">John Doe</h4>
              <span className="text-xs text-primary-foreground/70">johndoe@gmail.com</span>
            </div>
            <MoreVertical size={20} className="text-primary-foreground/70" />
          </div>
        </div>
      </nav>
    </aside>
  )
}

// The SidebarItem component (no changes needed)
export interface SidebarItemProps {
  icon: ReactNode
  text: string
  to: string
  active?: boolean
  alert?: boolean
}

function SidebarItem({ icon, text, to, active, alert }: SidebarItemProps) {
  const { expanded } = useContext(SidebarContext)

  const baseClasses = 'relative flex items-center py-2.5 px-3 my-1 font-medium rounded-md cursor-pointer transition-all duration-200 group'
  const activeClasses = 'bg-primary-foreground/10 text-primary-foreground shadow-lg shadow-primary/30'
  const inactiveClasses = 'text-primary-foreground/60 hover:bg-primary-foreground/10 hover:text-primary-foreground'

  return (
    <NavLink to={to}>
      {({ isActive }) => (
        <li
          className={`${baseClasses} ${
            isActive || active ? activeClasses : inactiveClasses
          }`}
        >
          {icon}
          <span
            className={`overflow-hidden transition-all duration-300 ${
              expanded ? 'w-52 ml-3' : 'w-0'
            }`}
          >
            {text}
          </span>
          
          {alert && !expanded && (
            <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-300" />
          )}

          {!expanded && (
            <div
              className={`
              absolute left-full rounded-md px-2 py-1 ml-6
              bg-primary text-primary-foreground text-sm border border-primary/50 shadow-lg
              invisible opacity-20 -translate-x-3 transition-all
              group-hover:visible group-hover:opacity-100 group-hover:translate-x-0 z-50
            `}
            >
              {text}
            </div>
          )}
        </li>
      )}
    </NavLink>
  )
}