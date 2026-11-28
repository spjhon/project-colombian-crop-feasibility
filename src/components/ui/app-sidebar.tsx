"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  LucideIcon,
  PlusCircle,
  UserCog,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { useContext } from "react";

import { Separator } from "./separator";

import { Button } from "./button";
import { LogoutButton } from "./LogoutButton";
import { ModeToggle } from "../LandingPage/NavBar/mode-toggle";
import { PermissionsContext } from "@/context/PermissionsLoaderContext";

interface NavItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const NavUser: NavItem[] = [
  {
    title: "Dashboard Principal",
    description: "Área principal del usuario",
    href: "/dashboard",
    icon: PlusCircle,
  },
  {
    title: "Mi Perfil",
    description: "Gestionar tu cuenta y credenciales",
    href: "/dashboard/perfil",
    icon: UserCog,
  },
];

export function AppSidebar() {
  const contextRecived = useContext(PermissionsContext);
  const user = contextRecived?.PermissionsContextValue.user;

  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <Sidebar variant="inset" className="p-0">
      <SidebarHeader className="flex flex-col gap-2.5 px-4 py-3 border-b border-sidebar-border/50">
        {(() => {
          const getUserInitials = (name?: string) => {
            if (!name) return "U";
            return name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .substring(0, 2)
              .toUpperCase();
          };

          return (
            <div className="flex items-center gap-3 px-0.5 opacity-85 hover:opacity-100 transition-opacity duration-200">
              <Avatar className="h-7 w-7 rounded-full border border-sidebar-border bg-sidebar-accent">
                <AvatarFallback className="rounded-full bg-muted text-[10px] font-medium text-muted-foreground">
                  {getUserInitials(user?.name)}
                </AvatarFallback>
              </Avatar>

              <div className="grid flex-1 text-left leading-none space-y-0.5">
                <span className="truncate text-xs font-medium text-sidebar-foreground">
                  {user?.name || "Usuario Activo"}
                </span>
                {user?.email && (
                  <span className="truncate text-[10px] text-muted-foreground font-normal">
                    {user.email}
                  </span>
                )}
              </div>
            </div>
          );
        })()}

        <Separator className="bg-sidebar-border/60 my-0.5" />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 pt-6 pb-3">
            <div className="flex items-center justify-between w-full px-3 py-2 rounded-lg font-semibold tracking-wide text-xs uppercase transition-all duration-200 border shadow-sm bg-linear-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 border-blue-500/20 text-blue-700 dark:from-blue-500/20 dark:via-indigo-500/20 dark:to-purple-500/20 dark:border-blue-400/30 dark:text-blue-300">
              <span>Rol Actual:</span>
              <span className="font-bold underline decoration-blue-500/50 underline-offset-4">
                Usuario Autenticado
              </span>
            </div>
          </SidebarGroupLabel>

          <SidebarGroupContent className="flex flex-col gap-2 px-2 mt-4">
            <SidebarMenu>
              {NavUser.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.href}>
                    <Link href={item.href}>
                      <SidebarMenuButton
                        isActive={active}
                        className={`h-15 w-full justify-start rounded-md my-3 border border-sidebar-border bg-sidebar-accent/50 text-sidebar-foreground transition-all duration-75 cursor-pointer font-bold shadow-2xl active:bg-sidebar-accent
                          ${
                            active
                              ? "translate-x-0.5 translate-y-0.5 shadow-none bg-sidebar-accent text-sidebar-accent-foreground border-sidebar-border"
                              : "text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent"
                          }
                        `}
                      >
                        <Icon className="w-20 shrink-0 text-sidebar-foreground" />
                        <div className="flex flex-col text-left space-y-1 font-bold">
                          <span className="text-sm tracking-tight leading-none text-sidebar-foreground">
                            {item.title}
                          </span>
                          {item.description && (
                            <span className="text-xs font-normal text-sidebar-foreground/60 tracking-wide leading-none">
                              {item.description}
                            </span>
                          )}
                        </div>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border/60 flex flex-col gap-3">
        <Button variant="outline" className="w-full p-0">
          <Link
            href="/dashboard"
            prefetch
            className="flex h-full w-full items-center justify-center gap-2 px-4 py-2"
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard</span>
          </Link>
        </Button>

        <div className="flex items-center justify-center gap-2 w-full">
          <LogoutButton />
          <ModeToggle />
        </div>

        <span className="text-xs text-center text-muted-foreground font-medium uppercase tracking-wider">
          Geo Empresa - v1.0
        </span>
      </SidebarFooter>
    </Sidebar>
  );
}