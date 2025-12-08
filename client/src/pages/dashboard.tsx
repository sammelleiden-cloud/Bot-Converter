import React, { useState } from "react";
import { MOCK_WATCHES, MOCK_ALERTS, PRICE_HISTORY_DATA } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Bell, 
  Search, 
  Plus, 
  Activity, 
  TrendingDown, 
  ExternalLink, 
  RefreshCw, 
  Settings, 
  Menu,
  Database,
  Eye,
  LucideIcon
} from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col border-r border-border bg-sidebar p-4 gap-6 sticky top-0 h-screen">
        <div className="flex items-center gap-2 px-2">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-mono font-bold text-xl tracking-tighter">PRICE//BOT</span>
        </div>

        <nav className="flex flex-col gap-1">
          <NavItem icon={Activity} label="Overview" active={activeTab === "overview"} onClick={() => setActiveTab("overview")} />
          <NavItem icon={Eye} label="Watches" active={activeTab === "watches"} onClick={() => setActiveTab("watches")} />
          <NavItem icon={Bell} label="Alerts" active={activeTab === "alerts"} onClick={() => setActiveTab("alerts")} badge={3} />
          <NavItem icon={Database} label="Data Sources" active={activeTab === "sources"} onClick={() => setActiveTab("sources")} />
          <NavItem icon={Settings} label="Settings" active={activeTab === "settings"} onClick={() => setActiveTab("settings")} />
        </nav>

        <div className="mt-auto">
          <Card className="bg-card/50 border-border">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground mb-2 font-mono">SYSTEM STATUS</div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span className="text-sm font-medium">Online</span>
              </div>
              <div className="text-xs text-muted-foreground">Last check: 24s ago</div>
            </CardContent>
          </Card>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-sidebar sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          <span className="font-mono font-bold text-lg">PRICE//BOT</span>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="bg-sidebar border-r border-border w-64 p-4">
            <div className="flex items-center gap-2 mb-8 px-2">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-mono font-bold text-xl tracking-tighter">PRICE//BOT</span>
            </div>
            <nav className="flex flex-col gap-1">
              <NavItem icon={Activity} label="Overview" active={activeTab === "overview"} onClick={() => setActiveTab("overview")} />
              <NavItem icon={Eye} label="Watches" active={activeTab === "watches"} onClick={() => setActiveTab("watches")} />
              <NavItem icon={Bell} label="Alerts" active={activeTab === "alerts"} onClick={() => setActiveTab("alerts")} badge={3} />
              <NavItem icon={Settings} label="Settings" active={activeTab === "settings"} onClick={() => setActiveTab("settings")} />
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold font-mono tracking-tight text-foreground">
              {activeTab === "overview" && "DASHBOARD"}
              {activeTab === "watches" && "WATCH LIST"}
              {activeTab === "alerts" && "ALERTS"}
              {activeTab === "settings" && "SYSTEM CONFIG"}
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Monitoring {MOCK_WATCHES.length} items across {4} marketplaces
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search items..." 
                className="pl-9 w-full md:w-[250px] bg-card border-input focus-visible:ring-primary h-9"
              />
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-9">
              <Plus className="mr-2 h-4 w-4" /> Add Watch
            </Button>
          </div>
        </header>

        {activeTab === "overview" && <OverviewView />}
        {activeTab === "watches" && <WatchesView />}
        {activeTab === "alerts" && <AlertsView />}
        {activeTab === "settings" && <SettingsView />}

      </main>
    </div>
  );
}

function NavItem({ icon: Icon, label, active, onClick, badge }: { icon: LucideIcon, label: string, active?: boolean, onClick: () => void, badge?: number }) {
  return (
    <button 
      onClick={onClick}
      className={`
        flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium transition-colors
        ${active 
          ? "bg-primary/10 text-primary" 
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
        }
      `}
    >
      <div className="flex items-center gap-3">
        <Icon className="w-4 h-4" />
        <span>{label}</span>
      </div>
      {badge && (
        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
          {badge}
        </span>
      )}
    </button>
  );
}

function OverviewView() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Watches" value={MOCK_WATCHES.length.toString()} icon={<Eye className="w-4 h-4 text-muted-foreground" />} change="+1 today" />
        <StatCard title="Active Alerts" value="3" icon={<Bell className="w-4 h-4 text-muted-foreground" />} change="Last 24h" active />
        <StatCard title="Lowest Price Found" value="€38.50" icon={<TrendingDown className="w-4 h-4 text-muted-foreground" />} sub="Mew EX #53" />
        <StatCard title="API Requests" value="1,240" icon={<Activity className="w-4 h-4 text-muted-foreground" />} change="98% Success" />
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        {/* Chart */}
        <Card className="md:col-span-4 border-border bg-card">
          <CardHeader>
            <CardTitle className="font-mono text-base">Market Trend: Charizard V</CardTitle>
            <CardDescription>Price fluctuation over last 24 hours</CardDescription>
          </CardHeader>
          <CardContent className="pl-0">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PRICE_HISTORY_DATA}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="time" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `€${value}`}
                  />
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--popover-foreground))' }}
                    itemStyle={{ color: 'hsl(var(--primary))' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorPrice)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="md:col-span-3 border-border bg-card">
          <CardHeader>
            <CardTitle className="font-mono text-base">Recent Alerts</CardTitle>
            <CardDescription>Latest price drops found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_ALERTS.map((alert) => (
                <div key={alert.id} className="flex items-start gap-4 p-3 rounded-lg border border-border bg-background/50 hover:bg-background/80 transition-colors">
                  <div className="mt-1 w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{alert.item_name}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      found on <span className="capitalize text-foreground">{alert.source}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-bold text-primary">€{alert.price.toFixed(2)}</div>
                    <div className="text-xs text-muted-foreground">Just now</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, change, sub, active }: any) {
  return (
    <Card className={`border-border bg-card ${active ? 'border-primary/50 ring-1 ring-primary/20' : ''}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-mono">{value}</div>
        {(change || sub) && (
          <p className="text-xs text-muted-foreground mt-1">
            {change && <span className={active ? "text-primary" : ""}>{change}</span>}
            {sub}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function WatchesView() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="font-mono text-base">Monitored Items</CardTitle>
            <CardDescription>Manage your active price tracking tasks</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="h-8 gap-2">
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="w-[300px]">Item Name</TableHead>
              <TableHead>Target Price</TableHead>
              <TableHead>Last Price</TableHead>
              <TableHead>Sources</TableHead>
              <TableHead>Last Checked</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_WATCHES.map((item) => (
              <TableRow key={item.id} className="border-border hover:bg-muted/30">
                <TableCell className="font-medium">
                  <div className="flex flex-col">
                    <span>{item.name}</span>
                    <span className="text-xs text-muted-foreground font-mono">{item.id}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-muted-foreground">
                  {item.limit_eur ? `< €${item.limit_eur}` : "Any"}
                </TableCell>
                <TableCell className="font-mono">
                  {item.last_price ? (
                    <span className={item.limit_eur && item.last_price < item.limit_eur ? "text-primary font-bold" : ""}>
                      €{item.last_price.toFixed(2)}
                    </span>
                  ) : "-"}
                </TableCell>
                <TableCell>
                  <div className="flex gap-1 flex-wrap">
                    {item.sources.map(s => (
                      <Badge key={s} variant="secondary" className="text-[10px] px-1 py-0 h-5 bg-secondary/10 text-secondary border border-secondary/20 rounded-sm capitalize">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{item.last_checked}</TableCell>
                <TableCell>
                  <Badge variant={item.status === "active" ? "default" : "outline"} className={item.status === "active" ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}>
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function AlertsView() {
  return (
    <div className="space-y-4">
      {MOCK_ALERTS.map((alert) => (
        <Card key={alert.id} className="border-border bg-card hover:border-primary/50 transition-colors">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded bg-primary/20 flex items-center justify-center text-primary">
              <TrendingDown className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-lg">{alert.item_name}</h3>
                <span className="font-mono text-xl font-bold text-primary">€{alert.price.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Database className="w-3 h-3" />
                  Source: <span className="capitalize text-foreground">{alert.source}</span>
                </span>
                <span>•</span>
                <span>{new Date(alert.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              View Deal <ExternalLink className="ml-2 w-3 h-3" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function SettingsView() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="font-mono text-base">Bot Configuration</CardTitle>
          <CardDescription>Global settings for the price checker</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Check Interval (seconds)</label>
            <Input type="number" defaultValue="300" className="bg-background border-input font-mono" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Alert Channel ID</label>
            <Input defaultValue="1234567890" className="bg-background border-input font-mono" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Exchange Rate Cache (TTL)</label>
            <Input defaultValue="3600" className="bg-background border-input font-mono" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="font-mono text-base">API Keys</CardTitle>
          <CardDescription>Manage your external service connections</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Discord Token</label>
            <Input type="password" value="••••••••••••••••••••" readOnly className="bg-background border-input font-mono" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Cardmarket App Token</label>
            <Input type="password" value="••••••••" readOnly className="bg-background border-input font-mono" />
          </div>
          <Button variant="outline" className="w-full mt-2">Update Credentials</Button>
        </CardContent>
      </Card>
    </div>
  );
}
