import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap, Users, Target, BarChart3, Magnet, MessageSquare, TrendingUp, Layers, Bot, User, Settings, Video, UserCheck, Rocket, PenTool, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navigationGroups = [
  {
    name: "AI",
    items: [
      { name: "Launch", href: "/ai-launch", icon: Zap },
      { name: "Campaigns", href: "/ai-email-sms", icon: Zap },
      { name: "Ads", href: "/ai-ads", icon: Target },
      { name: "Calls", href: "/call-booking", icon: Phone },
    ]
  },
  {
    name: "Core",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
      { name: "Leads", href: "/leads", icon: Users },
      { name: "Funnels", href: "/funnels", icon: Target },
    ]
  },
  {
    name: "Marketing",
    items: [
      { name: "Email", href: "/email-marketing", icon: PenTool },
      { name: "Pages", href: "/page-builder", icon: PenTool },
      { name: "Webinars", href: "/webinars", icon: Video },
    ]
  }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isHomepage = location.pathname === "/";
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img src="/cliently-logo.svg" alt="Cliently" className="w-8 h-8 rounded-lg" />
              <span className="font-bold text-xl text-foreground">CLIENTLY</span>
            </Link>
          </div>

          {/* Desktop Navigation - Only show on dashboard pages */}
          {!isHomepage && (
            <div className="hidden lg:flex items-center space-x-6">
              {navigationGroups.map((group) => (
                <div key={group.name} className="flex items-center space-x-4">
                  {group.items.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={cn(
                        "text-sm font-medium transition-colors hover:text-primary",
                        isActive(item.href) ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* Quick Actions */}
          <div className="hidden md:flex items-center space-x-2">
            {!isHomepage && (
              <>
                <Button variant="outline" size="sm" onClick={() => {
                  const event = new CustomEvent('quickAddLead');
                  window.dispatchEvent(event);
                }}>
                  <Users className="w-4 h-4 mr-2" />
                  Lead
                </Button>
                <Button variant="default" size="sm" onClick={() => {
                  window.location.href = '/funnels';
                  setTimeout(() => {
                    const event = new CustomEvent('createFunnel');
                    window.dispatchEvent(event);
                  }, 100);
                }}>
                  <Target className="w-4 h-4 mr-2" />
                  Funnel
                </Button>
              </>
            )}
            {isHomepage && (
              <>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/dashboard">Login</Link>
                </Button>
                <Button variant="gradient" size="sm" asChild>
                  <Link to="/dashboard">Start Free Trial</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {!isHomepage && navigationGroups.map((group) => (
                <div key={group.name} className="py-2">
                  <div className="px-3 text-xs font-semibold text-muted-foreground uppercase mb-1">{group.name}</div>
                  {group.items.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "block px-3 py-2 rounded-md text-base font-medium",
                        isActive(item.href) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              ))}
              <div className="pt-4 space-y-2">
                {isHomepage ? (
                  <>
                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/dashboard" onClick={() => setIsOpen(false)}>Login</Link>
                    </Button>
                    <Button variant="gradient" className="w-full" asChild>
                      <Link to="/dashboard" onClick={() => setIsOpen(false)}>Start Free Trial</Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" className="w-full" onClick={() => setIsOpen(false)}>
                      <Users className="w-4 h-4 mr-2" /> Quick Add Lead
                    </Button>
                    <Button variant="default" className="w-full" onClick={() => setIsOpen(false)}>
                      <Target className="w-4 h-4 mr-2" /> Create Funnel
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}