import FormPage from '@/pages/form';
import NotFound from '@/pages/not-found';
import { Suspense, lazy } from 'react';
import { Navigate, Outlet, useRoutes } from 'react-router-dom';
import Cookies from 'js-cookie';
import path from 'path';

// 2️⃣ Below your imports, before AppRouter, define:
function ProtectedRoute({ children }: { children: JSX.Element }) {
  const token = Cookies.get('token');
  return token ? children : <Navigate to="/login" replace />;
}
const DashboardLayout = lazy(
  () => import('@/components/layout/dashboard-layout')
);
const SignInPage = lazy(() => import('@/pages/auth/signin'));
const CarBookForm = lazy(() => import('@/pages/carBookForm'));
const ValleyQR = lazy(() => import('@/pages/valleyQR'));
const ValetsQR = lazy(
  () => import('@/pages/IparkPages/Components/Master/valetsQR')
);

const DashboardPage = lazy(() => import('@/pages/dashboard'));
const StudentPage = lazy(() => import('@/pages/students'));
const StudentDetailPage = lazy(
  () => import('@/pages/students/StudentDetailPage')
);
const IparkDashboard = lazy(() => import('@/pages/IparkPages/index.tsx'));
const Hotel = lazy(
  () => import('../pages/IparkPages/Components/Master/Hotel/Hotel')
);
const HotelBranch = lazy(
  () => import('../pages/IparkPages/Components/Master/HotelBranch/HotelBranch')
);
const Valet = lazy(
  () => import('../pages/IparkPages/Components/Master/Valet/Valet')
);
// ----------------------------------------------------------------------
const HotelBranchGroup = lazy(
  () =>
    import(
      '../pages/IparkPages/Components/Master/HotelBranchGroup/HotelBranchGroup'
    )
);

const DayWiseVehicle = lazy(
  () =>
    import(
      '../pages/IparkPages/Components/Report/DayWiseVehicle/DayWiseVehicle'
    )
);
export default function AppRouter() {
  const dashboardRoutes = [
    {
      path: '/',
      element: (
        <ProtectedRoute>
          <DashboardLayout>
            <Suspense>
              <Outlet />
            </Suspense>
          </DashboardLayout>
        </ProtectedRoute>
      ),
      children: [
        {
          path: '/dashboard',
          element: <DashboardPage />
          // index: true
        },
        {
          path: '/Hotel',
          element: <Hotel />
          // index: true
        },
        {
          path: '/HotelBranchGroup',
          element: <HotelBranchGroup />
          // index: true
        },
        {
          path: '/HotelBranch',
          element: <HotelBranch />
          // index: true
        },
        {
          path: '/Valet',
          element: <Valet />
          // index: true
        },
        {
          path: '/ValetsQR',
          element: <ValetsQR />
          // index: true
        },
        {
          // path: 'IparkDashboard',
          element: <IparkDashboard />,
          index: true
        },
        {
          path: 'student',
          element: <StudentPage />
        },
        {
          path: 'student/details',
          element: <StudentDetailPage />
        },
        {
          path: 'form',
          element: <FormPage />
        },
        {
          path: '/DayWiseVehicle',
          element: <DayWiseVehicle />
          // index: true
        }
      ]
    }
  ];

  const publicRoutes = [
    {
      path: '/login',
      element: <SignInPage />,
      index: true
    },
    {
      path: '/404',
      element: <NotFound />
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />
    },
    {
      path: '/carbook',
      element: <CarBookForm />
    },
    {
      path: '/valleyQR',
      element: <ValleyQR />
    }
  ];

  const routes = useRoutes([...dashboardRoutes, ...publicRoutes]);

  return routes;
}
