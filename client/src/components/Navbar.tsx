import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Menu, X, Zap, Users, Target, BarChart3, Magnet, 
  MessageSquare, TrendingUp, Layers, Bot, User, 
  Settings, Video, UserCheck, Rocket, PenTool, Phone,
  ChevronDown, FileText, Globe, Mail
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navigationGroups = [
  {
    name: "AI Features",
    items: [
      { name: "🚀 Launch Assistant", href: "/ai-launch", icon: Zap },
      { name: "🤖 Campaign Automation", href: "/ai-email-sms", icon: Zap },
      { name: "🎯 Ad Launcher", href: "/ai-ads", icon: Target },
      { name: "📞 Call & Booking", href: "/call-booking", icon: Phone },
    ]
  },
  {
    name: "Core Features",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
      { name: "Lead Magnets", href: "/lead-magnets", icon: Magnet },
      { name: "Funnels", href: "/funnels", icon: Target },
      { name: "🎯 Funnel Builder", href: "/funnel-builder", icon: Target },
      { name: "Leads", href: "/leads", icon: Users },
    ]
  },
  {
    name: "Email Marketing",
    items: [
      { name: "📧 Campaign Builder", href: "/email-marketing", icon: Mail },
      { name: "✉️ Email Builder", href: "/email-builder", icon: PenTool },
    ]
  },
  {
    name: "Learning & Growth",
    items: [
      { name: "🎥 Webinars", href: "/webinars", icon: Video },
      { name: "🏛️ Membership Site", href: "/membership", icon: UserCheck },
    ]
  },
  {
    name: "Marketing Tools", 
    items: [
      { name: "Page Builder", href: "/page-builder", icon: PenTool },
      { name: "🚀 Advanced Builder", href: "/advanced-builder", icon: Zap },
      { name: "Multi-Channel", href: "/channels", icon: MessageSquare },
      { name: "Analytics", href: "/analytics", icon: TrendingUp },
    ]
  },
  {
    name: "Business Growth",
    items: [
      { name: "🤝 Affiliates", href: "/affiliates", icon: UserCheck },
      { name: "🚀 Launch Planner", href: "/launch-planner", icon: Rocket },
    ]
  },
  {
    name: "Advanced",
    items: [
      { name: "CRM", href: "/crm", icon: Users },
      { name: "AI Coach", href: "/ai-coach", icon: Bot },
      { name: "Integrations", href: "/integrations", icon: Layers },
      { name: "Profile", href: "/profile", icon: User },
      { name: "Settings", href: "/settings", icon: Settings },
    ]
  }
];

// Helper to handle Lucide icons that might be missing or passed as components
const IconWrapper = ({ icon: Icon, className }: { icon: any, className?: string }) => {
  if (!Icon) return null;
  return <Icon className={className} />;
};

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

          {/* Desktop Navigation - Dropdowns */}
          {!isHomepage && (
            <div className="hidden lg:flex items-center space-x-2">
              {navigationGroups.map((group) => (
                <DropdownMenu key={group.name}>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="flex items-center gap-1 h-9 px-3">
                      {group.name}
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    {group.items.map((item) => (
                      <DropdownMenuItem key={item.name} asChild>
                        <Link
                          to={item.href}
                          className={cn(
                            "flex items-center gap-2 w-full cursor-pointer",
                            isActive(item.href) && "bg-accent text-accent-foreground"
                          )}
                        >
                          <IconWrapper icon={item.icon} className="h-4 w-4" />
                          <span>{item.name}</span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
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
                <Button variant="default" size="sm" asChild className="bg-primary text-white">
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
          <div className="md:hidden border-t border-border bg-background max-h-[calc(100vh-4rem)] overflow-y-auto">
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
                        "flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium",
                        isActive(item.href) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                      )}
                    >
                      <IconWrapper icon={item.icon} className="h-5 w-5" />
                      {item.name}
                    </Link>
                  ))}
                </div>
              ))}
              <div className="pt-4 pb-2 space-y-2 px-2">
                {isHomepage ? (
                  <>
                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/dashboard" onClick={() => setIsOpen(false)}>Login</Link>
                    </Button>
                    <Button variant="default" className="w-full bg-primary text-white" asChild>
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