import ReactDOM from 'react-dom/client';
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';
// import React, { Suspense, lazy } from 'react';

import './index.css';

import AdminLayouts from './views/admin/AdminLayouts';
import NotFound from './notFound';
import React, { lazy, Suspense } from 'react';
import { ThemeProvider } from './lib/theme';
import Loader from './components/ui/loader/Loader';


// Lazy-loaded components with simulated delay
const AdminContainer = lazy(() => 
  wait(3000).then(() => import('./views/admin/home/AdminHome'))
);

const AdminDashboard = lazy(() => 
  wait(3000).then(() => import('./views/admin/dashboard/AdminDashboard'))
);

const AdminProjects = lazy(() => 
  wait(3000).then(() => import('./views/admin/projects/AdminProjects'))
);

const AdminCalendar = lazy(() => 
  wait(3000).then(() => import('./views/admin/calendar/AdminCalendar'))
);

const AdminTasks = lazy(() => 
  wait(3000).then(() => import('./views/admin/tasks/AdminTasks'))
);

const AdminReporting = lazy(() => 
  wait(3000).then(() => import('./views/admin/reporting/AdminReporting'))
);

const AdminSettings = lazy(() => 
  wait(3000).then(() => import('./views/admin/settings/AdminSettings'))
);

const AdminHelp = lazy(() => 
  wait(3000).then(() => import('./views/admin/help/AdminHelp'))
);



// Route configuration
const routes = [
  // {
  //   path: '/facultyscheduler',
  //   element: <Navigate to="/facultyscheduler/user-login" />,
  // },
  // {
  //   path: 'facultyscheduler/user-login',
  //   element: (
  //     <Suspense fallback={<Loader />}>
  //       <Login />
  //     </Suspense>
  //   ),
  // },
  // {
  //   path: 'facultyscheduler/forgot-password',
  //   element: (
  //     <Suspense fallback={<Loader />}>
  //       <ForgotPassword  />
  //     </Suspense>
  //   ),
  // },

  // Admin
  {
    path: 'admin',
    element: <AdminLayouts />,
    children: [
      {
        path: '',
        element: <Navigate to="admin/user-home" />,
      },
      {
        path: 'user-home',
        element: 
          <Suspense fallback={<Loader />}>
            <AdminContainer />
          </Suspense>
      },
      {
        path: 'user-dashboard',
        element: 
          <Suspense fallback={<Loader />}>
            <AdminDashboard />
          </Suspense>
      },
      {
        path: 'user-projects',
        element: 
          <Suspense fallback={<Loader />}>
            <AdminProjects />
          </Suspense>
      },
      {
        path: 'user-calendar',
        element: 
          <Suspense fallback={<Loader />}>
            <AdminCalendar />
          </Suspense>
      },
      {
        path: 'user-tasks',
        element: 
          <Suspense fallback={<Loader />}>
            <AdminTasks />
          </Suspense>
      },
      {
        path: 'user-reporting',
        element: 
          <Suspense fallback={<Loader />}>
            <AdminReporting />
          </Suspense>
      },
      {
        path: 'user-settings',
        element: 
          <Suspense fallback={<Loader />}>
            <AdminSettings />
          </Suspense>
      },
      {
        path: 'user-help',
        element: 
          <Suspense fallback={<Loader />}>
            <AdminHelp />
          </Suspense>
      },
    ],
  },

  // Dean Department
  // {
  //   path: 'facultyscheduler/department/deans',
  //   element: <DeparmentContainerLayouts />,
  //   children: [
  //     {
  //       path: '',
  //       element: <Navigate to="department/deans/user-dashboard" />,
  //     },
  //     {
  //       path: 'user-dashboard',
  //       element: 
  //         <Suspense fallback={<Loader />}>
  //           <DepartmentDashboardContainer />
  //         </Suspense>
  //     },
  //     {
  //       path: 'faculty-loading',
  //       element: 
  //         <Suspense fallback={<Loader />}>
  //           <DepartmentFacultyLoading />
  //         </Suspense>
  //     },
  //     {
  //       path: 'my-schedule',
  //       element: 
  //         <Suspense fallback={<Loader />}>
  //           <ClassroomSchedule />
  //         </Suspense>
  //     },
      
  //   ],
  // },

  // Faculty
  // {
  //   path: 'facultyscheduler/faculty',
  //   element: <FacultyContainerLayouts />,
  //   children: [
  //     {
  //       path: '',
  //       element: <Navigate to="facultyscheduler/faculty/user-dashboard" />,
  //     },
  //     {
  //       path: 'user-dashboard',
  //       element: 
  //         <Suspense fallback={<Loader />}>
  //           <FacultyDashboardContainer />
  //         </Suspense>
  //     },
  //     {
  //       path: 'my-schedule',
  //       element: 
  //         <Suspense fallback={<Loader />}>
  //           <FacultySchedule />
  //         </Suspense>
  //     },
  //     {
  //       path: 'faculty-loading',
  //       element: 
  //         <Suspense fallback={<Loader />}>
  //           <FacultyLoading />
  //         </Suspense>
  //     },
  //     {
  //       path: 'notifications',
  //       element: 
  //         <Suspense fallback={<Loader />}>
  //           <FacultyNotification />
  //         </Suspense>
  //     },
  //     {
  //       path: 'profile',
  //       element: 
  //         <Suspense fallback={<Loader />}>
  //           <FacultyProfileContainer />
  //         </Suspense>
  //     },
  //     {
  //       path: 'settings',
  //       element: 
  //         <Suspense fallback={<Loader />}>
  //           <FacultySettings />
  //         </Suspense>
  //     },
  //   ],
  // },
  {
    path: '*',
    element: <NotFound />,
  },
];

// Create router
const router = createBrowserRouter(routes);

// Simulate delay function
function wait(time: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, time);
  });
}

// Render application
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
    {/* <Toaster richColors position="top-right" />  */}
  </React.StrictMode>
);