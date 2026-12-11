import type { RouteObject } from "react-router";
import { RouteErrorPage } from "../components/RouteErrorPage";
import { AboutPage } from "../features/about/AboutPage";
import { AcademicsPage } from "../features/academics/AcademicsPage";
import { AdmissionsPage } from "../features/admissions/AdmissionsPage";
import { AuthPage } from "../features/auth/AuthPage";
import { ContactPage } from "../features/contact/ContactPage";
import { HomePage } from "../features/home/HomePage";
import { LandingPage } from "../features/landing/LandingPage";
import { NotFoundPage } from "../features/not-found/NotFoundPage";
import { PortalPage } from "../features/portal/PortalPage";

/** Application route tree mapping public school pages, portal preview, and 404 fallback. */
export const routes: RouteObject[] = [
  {
    errorElement: <RouteErrorPage />,
    children: [
      { path: "/", element: <LandingPage /> },
      { path: "/home", element: <HomePage /> },
      { path: "/academics", element: <AcademicsPage /> },
      { path: "/admissions", element: <AdmissionsPage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/auth", element: <AuthPage /> },
      { path: "/portal", element: <PortalPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
