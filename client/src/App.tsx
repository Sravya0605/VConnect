import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ProtectedRoute from "@/components/ProtectedRoute";
import { UserRole } from "@shared/schema";

// Pages
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import Announcements from "@/pages/announcements";
import Feed from "@/pages/feed";
import Groups from "@/pages/groups";
import CreateGroup from "@/pages/create-group";
import GroupChat from "@/pages/group-chat";
import Events from "@/pages/events";
import Profile from "@/pages/profile";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* Auth Routes */}
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      
      {/* Protected Routes */}
      <Route path="/">
        {() => (
          <ProtectedRoute>
            <Announcements />
          </ProtectedRoute>
        )}
      </Route>
      
      <Route path="/announcements">
        {() => (
          <ProtectedRoute>
            <Announcements />
          </ProtectedRoute>
        )}
      </Route>
      
      <Route path="/feed">
        {() => (
          <ProtectedRoute>
            <Feed />
          </ProtectedRoute>
        )}
      </Route>
      
      <Route path="/groups">
        {() => (
          <ProtectedRoute>
            <Groups />
          </ProtectedRoute>
        )}
      </Route>
      
      <Route path="/create-group">
        {() => (
          <ProtectedRoute allowedRoles={[UserRole.FACULTY, UserRole.CLUB_LEADER]}>
            <CreateGroup />
          </ProtectedRoute>
        )}
      </Route>
      
      <Route path="/groups/:id">
        {(params) => (
          <ProtectedRoute>
            <GroupChat />
          </ProtectedRoute>
        )}
      </Route>
      
      <Route path="/events">
        {() => (
          <ProtectedRoute>
            <Events />
          </ProtectedRoute>
        )}
      </Route>
      
      <Route path="/profile">
        {() => (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        )}
      </Route>
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
