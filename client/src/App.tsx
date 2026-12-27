import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import PublicShell from "./components/shell/PublicShell";
import { ThemeProvider } from "./contexts/ThemeContext";
import { APP_ROUTES, type AppRoute } from "./navigation/siteNavigation";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import LevelTest from "./pages/LevelTest";
import Notes from "./pages/Notes";
import Curriculum from "./pages/Curriculum";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import LearningLibrary from "./pages/LearningLibrary";
import WritingPractice from "./pages/WritingPractice";
import SpeakingPractice from "./pages/SpeakingPractice";
import Profile from "./pages/Profile";
import LearningFaq from "./pages/LearningFaq";
import Membership from "./pages/Membership";
import CommunityPreview from "./pages/CommunityPreview";

const pages = { Home, Courses, LevelTest, Notes, Curriculum, StudentDashboard, AdminDashboard, LearningLibrary, WritingPractice, SpeakingPractice, Profile, LearningFaq, Membership, CommunityPreview };
// /ogrenme is still a member-audience route; only its outer chrome is shared for the guest sample flow.
const publicShellPaths = new Set(["/", "/dersler", "/uyelik", "/topluluk", "/seviye-testi", "/mufredat", "/notlar", "/ogrenme", "/yazma", "/konusma", "/soru-cevap"]);

function RoutePage({ route }: { route: AppRoute }) {
  const Page = pages[route.component];
  const page = <div data-route={route.path}><Page /></div>;
  if (!publicShellPaths.has(route.path)) return page;
  return <PublicShell variant={route.path === "/seviye-testi" ? "navy" : "default"}>{page}</PublicShell>;
}

function Router() {
  const [location] = useLocation();
  return <div className="route-page-enter" key={location}>
    <Switch>
      {APP_ROUTES.map((route) => <Route key={route.path} path={route.path}>{() => <RoutePage route={route} />}</Route>)}
      <Route path="/404"><NotFound /></Route>
      <Route><NotFound /></Route>
    </Switch>
  </div>;
}

function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}

export default App;
