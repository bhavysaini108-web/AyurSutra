import { Link, useLocation } from "wouter";
import { Heart, Bell } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";

export default function Header() {
  const [location] = useLocation();
  
  const { data: currentUser } = useQuery<User>({
    queryKey: ["/api/user/current"],
  });

  const navigation = [
    { name: "My Dashboard", href: "/", active: location === "/" || location === "/dashboard" },
    { name: "My Appointments", href: "/scheduling", active: location === "/scheduling" },
    { name: "My Progress", href: "/progress", active: location === "/progress" },
    { name: "My Profile", href: "/profile", active: location === "/profile" },
    { name: "Help & Support", href: "/support", active: location === "/support" },
  ];

  return (
    <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">Panchakarma Care</h1>
              <p className="text-sm text-muted-foreground font-serif">Traditional Healing, Modern Management</p>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <span
                  className={
                    item.active
                      ? "text-primary font-medium border-b-2 border-primary pb-1 cursor-pointer"
                      : "text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  }
                  data-testid={`nav-${item.name.toLowerCase()}`}
                >
                  {item.name}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <button 
                className="p-2 text-muted-foreground hover:text-foreground relative"
                data-testid="notifications-button"
              >
                <Bell className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center notification-badge">
                  3
                </span>
              </button>
            </div>
            <div className="hidden sm:flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground" data-testid="user-name">
                  {currentUser?.name || "Dr. Priya Sharma"}
                </p>
                <p className="text-xs text-muted-foreground" data-testid="user-role">
                  {currentUser?.specialization || "Ayurveda Practitioner"}
                </p>
              </div>
              <img 
                className="w-10 h-10 rounded-full object-cover" 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                alt="Profile picture"
                data-testid="user-avatar"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
