import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  MoreHorizontal,
  PlusCircle,
  Search,
  ChevronDown,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

// Sample data for projects
const projects = [
  {
    name: 'Website Redesign',
    status: 'In Progress',
    dueDate: '2024-12-15',
    team: ['/avatars/01.png', '/avatars/02.png', '/avatars/03.png'],
    progress: 75,
  },
  {
    name: 'Mobile App Development',
    status: 'Completed',
    dueDate: '2024-10-30',
    team: ['/avatars/04.png', '/avatars/05.png'],
    progress: 100,
  },
  {
    name: 'API Integration',
    status: 'On Hold',
    dueDate: '2025-01-20',
    team: ['/avatars/01.png', '/avatars/04.png', '/avatars/02.png'],
    progress: 20,
  },
  {
    name: 'Marketing Campaign',
    status: 'Not Started',
    dueDate: '2024-11-25',
    team: ['/avatars/03.png', '/avatars/05.png'],
    progress: 0,
  },
]

function AdminProjects() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <div className="relative">
        {/* Consistent header background */}
        <div className="absolute top-0 left-0 w-full h-64 bg-primary rounded-b-3xl -z-10" />

        <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground">
                Projects
              </h1>
              <p className="text-primary-foreground/80 mt-2">
                Manage and track all your ongoing and completed projects.
              </p>
            </div>
            <Button className="mt-4 md:mt-0 group">
              <PlusCircle className="h-5 w-5 mr-2 group-hover:rotate-90 transition-transform" />
              Add New Project
            </Button>
          </div>

          {/* Project Filters and Search */}
          <Card className="shadow-lg mb-8 bg-card/80 backdrop-blur-sm border-border/20">
            <CardContent className="p-4 flex flex-col md:flex-row items-center gap-4">
              <div className="relative w-full md:flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  placeholder="Search projects..."
                  className="w-full bg-transparent pl-10 pr-4 py-2 border rounded-lg focus:ring-primary focus:border-primary"
                />
              </div>
              <div className="flex items-center gap-4">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                      Status: All <ChevronDown className="h-4 w-4 ml-2" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>In Progress</DropdownMenuItem>
                    <DropdownMenuItem>Completed</DropdownMenuItem>
                    <DropdownMenuItem>On Hold</DropdownMenuItem>
                    <DropdownMenuItem>Not Started</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline">
                  Sort By: Due Date <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Projects Grid - This div handles the layout for the cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}

// Helper component for project cards
type ProjectCardProps = {
  name: string
  status: string
  dueDate: string
  team: string[]
  progress: number
}

function ProjectCard({
  name,
  status,
  dueDate,
  team,
  progress,
}: ProjectCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'In Progress':
        return 'bg-blue-500'
      case 'Completed':
        return 'bg-green-500'
      case 'On Hold':
        return 'bg-yellow-500'
      case 'Not Started':
        return 'bg-gray-500'
      default:
        return 'bg-gray-500'
    }
  }

  // The ProjectCard component should return only the Card element itself.
  // The extra wrapping div has been removed.
  return (
    <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-semibold">{name}</CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>View Details</DropdownMenuItem>
              <DropdownMenuItem>Edit Project</DropdownMenuItem>
              <DropdownMenuItem className="text-red-500">
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Badge
          variant="secondary"
          className={`w-fit ${getStatusColor()} text-white`}
        >
          {status}
        </Badge>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">Due Date</p>
          <p className="font-medium">{dueDate}</p>
        </div>
        <div className="mb-6">
          <p className="text-sm text-muted-foreground mb-2">Team</p>
          <div className="flex -space-x-2">
            {team.map((member, index) => (
              <Avatar key={index} className="border-2 border-card">
                <AvatarImage src={member} />
                <AvatarFallback>{`U${index + 1}`}</AvatarFallback>
              </Avatar>
            ))}
            {/* Example of showing a +N for more members */}
            <Avatar>
              <AvatarFallback>+</AvatarFallback>
            </Avatar>
          </div>
        </div>
        <div>
          <div className="flex justify-between items-center mb-1">
            <p className="text-sm text-muted-foreground">Progress</p>
            <span className="text-sm font-semibold">{progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2.5">
            <div
              className={`${getStatusColor()} h-2.5 rounded-full`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default AdminProjects