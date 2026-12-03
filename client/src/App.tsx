import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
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

// NOTE: About pages
// - When the app has many pages, lazy-load them instead of importing each one above:
//   `const Foo = lazy(() => import("./pages/Foo"))`, and wrap `<Switch>` in `<Suspense>`
// - A page imported above is fetched on every load, and Preview requests each source file
//   separately, so the number of requests grows with the number of pages

function Router() {
  const [location] = useLocation();
  // make sure to consider if you need authentication for certain routes
  return (
    <div className="route-page-enter" key={location}>
      <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/dersler"} component={Courses} />
      <Route path={"/seviye-testi"} component={LevelTest} />
      <Route path={"/notlar"} component={Notes} />
      <Route path={"/mufredat"} component={Curriculum} />
      <Route path={"/ogrenci-paneli"} component={StudentDashboard} />
      <Route path={"/yonetim"} component={AdminDashboard} />
      <Route path={"/ogrenme"} component={LearningLibrary} />
      <Route path={"/yazma"} component={WritingPractice} />
      <Route path={"/konusma"} component={SpeakingPractice} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
