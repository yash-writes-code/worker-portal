import { useState } from "react";
import { Calendar, BarChart3, FileText, CheckCircle, Moon, Sun, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface WorkerLayoutProps {
  children: React.ReactNode;
  currentPage: "jobs" | "performance" | "sops";
  onPageChange: (page: "jobs" | "performance" | "sops") => void;
}

export function WorkerLayout({ children, currentPage, onPageChange }: WorkerLayoutProps) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const navigationItems = [
    { id: "jobs", label: "My Jobs", icon: Calendar },
    { id: "performance", label: "Performance", icon: BarChart3 },
    { id: "sops", label: "SOPs & Legal", icon: FileText },
  ];

  const NavigationContent = () => (
    <div className="space-y-2">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        return (
          <Button
            key={item.id}
            variant={currentPage === item.id ? "default" : "ghost"}
            className="w-full justify-start text-base py-6"
            onClick={() => onPageChange(item.id as any)}
          >
            <Icon className="mr-3 h-5 w-5" />
            {item.label}
          </Button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-50 bg-card border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72">
                <div className="py-6">
                  <h2 className="text-lg font-semibold mb-6">Worker Portal</h2>
                  <NavigationContent />
                </div>
              </SheetContent>
            </Sheet>
            <h1 className="text-lg font-semibold">Worker Portal</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={toggleTheme}>
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-card border-r min-h-screen">
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-xl font-bold">Worker Portal</h1>
              <Button variant="ghost" size="sm" onClick={toggleTheme}>
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
            <NavigationContent />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}