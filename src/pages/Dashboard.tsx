
import React, { useState } from "react";
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { AdminDashboard } from '@/components/dashboard/AdminDashboard';
import { LicensorDashboard } from '@/components/dashboard/LicensorDashboard';
import { LicenseeDashboard } from '@/components/dashboard/LicenseeDashboard';
import { ServiceProviderDashboard } from '@/components/dashboard/ServiceProviderDashboard';
import { FactoryDashboard } from '@/components/dashboard/FactoryDashboard';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { 
  BarChart3, 
  ChevronDown, 
  Clock, 
  Laptop, 
  MoreHorizontal, 
  Plus, 
  Shield,
  User as UserIcon, 
  File,
  Bug,
  CheckCircle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Define initial widget placement
const initialWidgets = [
  {
    id: "stats",
    title: "Project Stats",
    type: "stats",
    column: 0,
  },
  {
    id: "tasks",
    title: "Tasks",
    type: "tasks",
    column: 1,
  },
  {
    id: "activity",
    title: "Recent Activity",
    type: "activity",
    column: 2,
  },
  {
    id: "projects",
    title: "Active Projects",
    type: "projects",
    column: 0,
  },
  {
    id: "chart",
    title: "Tasks Overview",
    type: "chart",
    column: 1,
  },
  {
    id: "status",
    title: "Project Status",
    type: "status",
    column: 2,
  },
];

// SortableWidget component to replace Draggable
const SortableWidget = ({ id, index }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const widget = initialWidgets.find(w => w.id === id);
  if (!widget) return null;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="mb-6">
      <Card className="shadow-sm">
        <CardHeader 
          className="p-4 flex flex-row items-center justify-between space-y-0 pb-2"
          {...attributes}
          {...listeners}
        >
          <CardTitle className="text-md font-medium">{widget.title}</CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Refresh</DropdownMenuItem>
              <DropdownMenuItem>Configure</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">Remove</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>
        <CardContent>
          {widget.type === "stats" && <StatsWidget />}
          {widget.type === "tasks" && <TasksWidget />}
          {widget.type === "activity" && <ActivityWidget />}
          {widget.type === "projects" && <ProjectsWidget />}
          {widget.type === "chart" && <ChartWidget />}
          {widget.type === "status" && <StatusWidget />}
        </CardContent>
      </Card>
    </div>
  );
};

// Column component for organizing widgets
const Column = ({ id, items }) => {
  return (
    <SortableContext 
      items={items}
      strategy={verticalListSortingStrategy}
    >
      <div className="space-y-4">
        {items.map((widgetId, index) => (
          <SortableWidget key={widgetId} id={widgetId} index={index} />
        ))}
      </div>
    </SortableContext>
  );
};

const Dashboard = () => {
  const { roles, activeRole } = useMultiRoleAuth();
  const [columns, setColumns] = useState({
    0: initialWidgets.filter((w) => w.column === 0).map((w) => w.id),
    1: initialWidgets.filter((w) => w.column === 1).map((w) => w.id),
    2: initialWidgets.filter((w) => w.column === 2).map((w) => w.id),
  });

  // All hooks must be called before any conditional returns
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Show role-specific dashboard based on active role
  if (activeRole === 'admin') {
    return (
      <div className="space-y-6 pb-16 md:pb-0">
        <AdminDashboard />
      </div>
    );
  }

  if (activeRole === 'licensor') {
    return (
      <div className="space-y-6 pb-16 md:pb-0">
        <LicensorDashboard />
      </div>
    );
  }

  if (activeRole === 'licensee') {
    return (
      <div className="space-y-6 pb-16 md:pb-0">
        <LicenseeDashboard />
      </div>
    );
  }

  if (activeRole === 'service_provider') {
    return (
      <div className="space-y-6 pb-16 md:pb-0">
        <ServiceProviderDashboard />
      </div>
    );
  }

  if (activeRole === 'factory') {
    return (
      <div className="space-y-6 pb-16 md:pb-0">
        <FactoryDashboard />
      </div>
    );
  }


  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) return;
    
    const activeId = active.id as string;
    const overId = over.id as string;
    
    if (activeId === overId) return;
    
    // Find which column the widget is in
    let sourceColumnId: number | null = null;
    let sourceIndex: number | null = null;
    
    Object.entries(columns).forEach(([colId, widgetIds]) => {
      const colIndex = widgetIds.indexOf(activeId);
      if (colIndex !== -1) {
        sourceColumnId = Number(colId);
        sourceIndex = colIndex;
      }
    });
    
    if (sourceColumnId === null || sourceIndex === null) return;
    
    // For now, we're only handling reordering within the same column
    const newColumns = { ...columns };
    const updatedColumn = [...newColumns[sourceColumnId]];
    
    // Find the destination index
    const destinationIndex = updatedColumn.indexOf(overId);
    
    // Reorder
    const reordered = arrayMove(updatedColumn, sourceIndex, destinationIndex);
    
    // Update columns
    setColumns({
      ...columns,
      [sourceColumnId]: reordered,
    });
  };

  return (
    <div className="space-y-6 pb-16 md:pb-0">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <div className="flex items-center gap-2">
          <Button className="hidden md:flex">
            <Plus className="mr-2 h-4 w-4" />
            Add Widget
          </Button>
        </div>
      </div>
      
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="licensing">Licensing</TabsTrigger>
          <TabsTrigger value="monetization">Monetization</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="m-0">
          <DndContext 
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((columnId) => (
                <Column 
                  key={columnId}
                  id={columnId}
                  items={columns[columnId]} 
                />
              ))}
            </div>
          </DndContext>
        </TabsContent>
        
        <TabsContent value="projects" className="m-0">
          <div className="flex items-center justify-center h-40 bg-gray-50 dark:bg-gray-800 rounded-md">
            <p className="text-muted-foreground">Projects dashboard content</p>
          </div>
        </TabsContent>
        
        <TabsContent value="licensing" className="m-0">
          <div className="flex items-center justify-center h-40 bg-gray-50 dark:bg-gray-800 rounded-md">
            <p className="text-muted-foreground">Licensing dashboard content</p>
          </div>
        </TabsContent>
        
        <TabsContent value="monetization" className="m-0">
          <div className="flex items-center justify-center h-40 bg-gray-50 dark:bg-gray-800 rounded-md">
            <p className="text-muted-foreground">Monetization dashboard content</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Widget components
const StatsWidget = () => {
  const stats = [
    { name: "Total Project", value: 1, icon: File, color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
    { name: "Total Task", value: 0, icon: CheckCircle, color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" },
    { name: "Total Bug", value: 0, icon: Bug, color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" },
    { name: "Total User", value: 4, icon: UserIcon, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <div key={stat.name} className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.name}</p>
              <h4 className="mt-2 text-3xl font-bold">{stat.value}</h4>
            </div>
            <div className={`p-2 rounded-full ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const TasksWidget = () => {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h4 className="text-sm font-semibold">Recent Tasks</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400">0 Tasks completed out of 0</p>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-center h-24 border border-dashed rounded-lg bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
          <p className="text-sm text-muted-foreground">No tasks found</p>
        </div>
      </div>
    </div>
  );
};

const ActivityWidget = () => {
  const activities = [
    {
      id: 1,
      user: "John Doe",
      action: "created a new project",
      time: "2 hours ago",
      icon: Plus,
      iconColor: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    },
    {
      id: 2,
      user: "Jane Smith",
      action: "updated task status",
      time: "4 hours ago",
      icon: CheckCircle,
      iconColor: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    },
    {
      id: 3,
      user: "Alex Johnson",
      action: "commented on project",
      time: "yesterday",
      icon: UserIcon,
      iconColor: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    },
  ];

  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-start space-x-4">
          <div className={`p-2 rounded-full ${activity.iconColor}`}>
            <activity.icon className="h-4 w-4" />
          </div>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="font-medium">{activity.user}</span> {activity.action}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
              <Clock className="mr-1 h-3 w-3" />
              {activity.time}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

const ProjectsWidget = () => {
  const projects = [
    {
      id: 1,
      name: "Incipit",
      description: "Optimizes project management with task tracking, timelines, and real-time progress monitoring",
      progress: 65,
      team: ["user1.jpg", "user2.jpg", "user3.jpg"],
    },
  ];

  return (
    <div className="space-y-4">
      {projects.map((project) => (
        <div key={project.id} className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h4 className="text-md font-semibold">{project.name}</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{project.description}</p>
            </div>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex -space-x-2">
                {project.team.map((user, i) => (
                  <div 
                    key={i} 
                    className="h-6 w-6 rounded-full border-2 border-white dark:border-gray-800 overflow-hidden bg-gray-200 dark:bg-gray-700">
                  </div>
                ))}
              </div>
              <span className="text-xs font-medium">{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-1" />
          </div>
        </div>
      ))}
    </div>
  );
};

const ChartWidget = () => {
  // This would be a chart in a real implementation
  return (
    <div className="h-64 flex flex-col items-center justify-center">
      <div className="w-full h-full flex items-end justify-between px-2">
        <div className="h-1/4 w-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
        <div className="h-1/2 w-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="h-1/3 w-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
        <div className="h-3/4 w-8 bg-igl-purple rounded"></div>
        <div className="h-1/5 w-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
        <div className="h-2/5 w-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="h-3/5 w-8 bg-igl-purple rounded"></div>
      </div>
      <div className="flex justify-between w-full mt-4 text-xs text-gray-500">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>
    </div>
  );
};

const StatusWidget = () => {
  return (
    <div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 rounded-full bg-green-500"></div>
            <span className="text-sm font-medium">Completed</span>
          </div>
          <span className="text-sm font-bold">2</span>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 rounded-full bg-blue-500"></div>
            <span className="text-sm font-medium">In Progress</span>
          </div>
          <span className="text-sm font-bold">1</span>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
            <span className="text-sm font-medium">On Hold</span>
          </div>
          <span className="text-sm font-bold">0</span>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 rounded-full bg-red-500"></div>
            <span className="text-sm font-medium">Canceled</span>
          </div>
          <span className="text-sm font-bold">0</span>
        </div>
        
        <div className="mt-6 pt-6 border-t dark:border-gray-700">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Total Projects</span>
            <span className="text-sm font-bold">3</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
