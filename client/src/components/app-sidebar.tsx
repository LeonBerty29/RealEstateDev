import { usePathname } from 'next/navigation'
import React from 'react'
import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from './ui/sidebar'
import { Building, FileText, Heart, Home, Menu, X } from 'lucide-react'
import { NAVBAR_HEIGHT } from '@/lib/constants'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export const AppSidebar = ({
  userType
}: AppSidebarProps) => {
  const pathname = usePathname()
  const { toggleSidebar, open } = useSidebar()

  const navLinks = userType === "manager" ? [
    {
      icon: Building,
      label: "Properties",
      href: "/managers/properties"
    },
    {
      icon: FileText,
      label: "Applications",
      href: "/managers/applications"
    },
    {
      icon: FileText,
      label: "Settings",
      href: "/managers/settings"
    },
  ]
    :
    [
      {
        icon: Heart,
        label: "Favorites",
        href: "/tenants/favorites"
      },
      {
        icon: FileText,
        label: "Applications",
        href: "/tenants/applications"
      },
      {
        icon: Home,
        label: "Residencies",
        href: "/tenants/residencies"
      },
      {
        icon: FileText,
        label: "Settings",
        href: "/tenants/settings"
      },
    ]
  return (
    <>
      <Sidebar
        collapsible='icon'
        className='fixed left-0 bg-white shadow-lg'
        style={{
          top: `${NAVBAR_HEIGHT}px`,
          height: `calc(100vh - ${NAVBAR_HEIGHT})`
        }}
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <div
                className={cn("min-h-[56px] flex w-full items-center pt-3 mb-3",
                  open ? "justify-between px-6" : "justify-center"
                )}
              >
                {
                  open ? (
                    <>
                      <h1 className="text-xl font-bold text-gray-800">
                        {userType === "manager" ? "Manager View" : "Renter View"}
                      </h1>
                      <button
                        className="hover:bg-gray-100 p-2 rounded-md"
                        onClick={() => toggleSidebar()}
                      >
                        <X className='size-6 text-gray-600' />
                      </button>
                    </>
                  ) : (
                    <button
                      className="hover:bg-gray-100 p-2 rounded-md"
                      onClick={() => toggleSidebar()}
                    >
                      <Menu className='size-6 text-gray-600' />
                    </button>
                  )
                }
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          <SidebarMenu className={cn(
            !open && "gap-5"
          )}>
            {
              navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <SidebarMenuItem key={link.href}>
                    <SidebarMenuButton
                      asChild
                      className={cn(
                        "flex items-center justify-center !px-0 !py-4 group-data-[collapsible=icon]:p-0! group-data-[collapsible=icon]:py-4!",
                        isActive ? "bg-gray-100" : "text-gray-600 hover:bg-gray-100",
                        open ? "text-blue-600" : ""
                      )}
                    >
                      <Link href={link.href} className={cn(
                        "w-full !px-7 !py-7 !flex mx-auto",
                        open && "justify-start"
                      )} scroll={false}>
                        <div className="flex items-center gap-3">
                          <link.icon
                            className={cn(
                              "size-5",
                              isActive ? "text-blue-600" : "text-gray-600"
                            )}
                          />
                          <span className={
                            cn(
                              "font-medium",
                              isActive ? "text-blue-600" : "text-gray-600",
                              !open && "hidden"
                            )
                          }>
                            {link.label}
                          </span>
                        </div>
                      </Link>


                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })
            }
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
    </>
  )
}
