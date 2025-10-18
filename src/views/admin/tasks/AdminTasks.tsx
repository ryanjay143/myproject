import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, MessageSquare, MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// --- Type Definitions (Unchanged) ---
type Priority = 'High' | 'Medium' | 'Low';
interface TaskItem {
  id: string;
  content: string;
  priority: Priority;
  tags: string[];
  comments: number;
  user: string;
}
interface Column {
  name: string;
  items: TaskItem[];
}
type Columns = {
  [key: string]: Column;
};

// --- Sample Data (Unchanged) ---
const initialColumns: Columns = {
  'todo': {
    name: 'To Do',
    items: [
      { id: '1', content: 'Design the new landing page hero section', priority: 'High', tags: ['UI/UX'], comments: 3, user: '/avatars/01.png' },
      { id: '2', content: 'Develop the user authentication flow', priority: 'Medium', tags: ['Backend'], comments: 5, user: '/avatars/02.png' },
    ],
  },
  'in-progress': {
    name: 'In Progress',
    items: [
      { id: '3', content: 'Set up the CI/CD pipeline for the new feature', priority: 'High', tags: ['DevOps'], comments: 1, user: '/avatars/03.png' },
    ],
  },
  'done': {
    name: 'Done',
    items: [
      { id: '4', content: 'Fix the login button bug on the mobile app', priority: 'Low', tags: ['Bugs', 'Mobile'], comments: 8, user: '/avatars/04.png' },
    ],
  },
};

const priorityColors: Record<Priority, string> = {
  High: 'bg-red-500/20 text-red-700 border-red-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30',
  Low: 'bg-green-500/20 text-green-700 border-green-500/30',
};

// --- Main Component ---
function AdminTasks() {
  const [columns, setColumns] = useState<Columns>(initialColumns);

  // --- NEW: Function to handle moving tasks between columns ---
  const handleMoveTask = (taskId: string, sourceColumnId: string, destinationColumnId: string) => {
    // Prevent moving to the same column
    if (sourceColumnId === destinationColumnId) return;

    // Deep copy to avoid direct state mutation
    const newColumns = JSON.parse(JSON.stringify(columns));
    
    const sourceColumn = newColumns[sourceColumnId];
    const destColumn = newColumns[destinationColumnId];

    // Find and remove the task from the source column
    const taskIndex = sourceColumn.items.findIndex((item: TaskItem) => item.id === taskId);
    if (taskIndex === -1) return; // Task not found
    const [movedTask] = sourceColumn.items.splice(taskIndex, 1);

    // Add the task to the destination column
    destColumn.items.push(movedTask);
    
    setColumns(newColumns);
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground tracking-tight">Tasks</h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Organize your workflow with an interactive task board.
            </p>
          </div>
          <Button size="lg" className="mt-4 sm:mt-0 group">
            <PlusCircle className="h-5 w-5 mr-2 group-hover:rotate-90 transition-transform" />
            Add New Task
          </Button>
        </div>

        {/* Kanban Board (No Drag-and-Drop Context Needed) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {Object.entries(columns).map(([columnId, column]) => (
            <ColumnCard key={columnId} columnId={columnId} column={column} allColumns={columns} onMoveTask={handleMoveTask} />
          ))}
        </div>
      </main>
    </div>
  );
}

// --- Helper Component for a Column ---
interface ColumnCardProps {
  columnId: string;
  column: Column;
  allColumns: Columns;
  onMoveTask: (taskId: string, sourceColumnId: string, destinationColumnId: string) => void;
}

function ColumnCard({ columnId, column, allColumns, onMoveTask }: ColumnCardProps) {
  return (
    <Card className="bg-muted/50 h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b">
        <CardTitle className="text-lg font-semibold">{column.name}</CardTitle>
        <Badge variant="secondary">{column.items.length}</Badge>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        {column.items.map((item) => (
          <TaskCard key={item.id} item={item} columnId={columnId} allColumns={allColumns} onMoveTask={onMoveTask} />
        ))}
      </CardContent>
    </Card>
  );
}

// --- Helper Component for a Task Card ---
interface TaskCardProps {
  item: TaskItem;
  columnId: string;
  allColumns: Columns;
  onMoveTask: (taskId: string, sourceColumnId: string, destinationColumnId: string) => void;
}

function TaskCard({ item, columnId, allColumns, onMoveTask }: TaskCardProps) {
  return (
    <Card className="bg-card shadow-md hover:shadow-lg transition-shadow group">
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <p className="font-semibold leading-tight pr-2">{item.content}</p>
          {/* NEW: Dropdown Menu for moving tasks */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {Object.keys(allColumns)
                .filter(destColumnId => destColumnId !== columnId) // Don't show option to move to current column
                .map(destColumnId => (
                  <DropdownMenuItem key={destColumnId} onClick={() => onMoveTask(item.id, columnId, destColumnId)}>
                    Move to {allColumns[destColumnId].name}
                  </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className={priorityColors[item.priority]}>{item.priority}</Badge>
          {item.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
        </div>
        <div className="flex items-center justify-between text-muted-foreground">
          <div className="flex items-center gap-1">
            <MessageSquare className="h-4 w-4" />
            <span className="text-sm">{item.comments}</span>
          </div>
          <Avatar className="h-6 w-6">
            <AvatarImage src={item.user} />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </CardContent>
    </Card>
  );
}

export default AdminTasks;