import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import Logo from "../../public/logos/logo.png"
import { Image as ImageIcon, Video, Code, Calculator, Minus, Plus, Wrench } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"

const data = {
  navMain: [
    {
      title: "Image Tools",
      url: "#",
      icon: ImageIcon,
      items: [
        {
          title: "Background Remover",
          url: "/image-tools/background-remover",
        },
        {
          title: "Compress",
          url: "/image-tools/compress",
        },
        {
          title: "Enhance",
          url: "/image-tools/enhance",
        },
        {
          title: "Convert",
          url: "/image-tools/convert",
        },
      ],
    },
    {
      title: "Video Tools",
      url: "#",
      icon: Video,
      items: [
        {
          title: "Download",
          url: "/video-tools/download",
        },
        {
          title: "Convert",
          url: "/video-tools/convert",
        },
        {
          title: "Compress",
          url: "/video-tools/compress",
        },
        {
          title: "Extract Audio",
          url: "/video-tools/extract-audio",
        },
      ],
    },
    {
      title: "Dev Tools",
      url: "#",
      icon: Code,
      items: [
        {
          title: "Gradient Generator",
          url: "/dev-tools/gradient-generator",
        },
        {
          title: "UUID Generator",
          url: "/dev-tools/uuid-generator",
        },
        {
          title: "Color Tools",
          url: "/dev-tools/color-tools",
        },
        {
          title: "QR Generator",
          url: "/dev-tools/qr-generator",
        },
      ],
    },
    {
      title: "Utilities",
      url: "#",
      icon: Calculator,
      items: [
        {
          title: "Currency Converter",
          url: "/utilities/currency-converter",
        },
        {
          title: "Unit Converter",
          url: "/utilities/unit-converter",
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">

                <div className="w-full flex items-center h-full bg-white rounded-md">
                  <Image src={Logo} alt="ToolBox Logo" width={100} height={150} className="object-cover px-2 "/>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {data.navMain.map((item, index) => (
              <Collapsible
                key={item.title}
                defaultOpen={index === 0}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      {item.icon && <item.icon className="size-4" />}
                      {item.title}{" "}
                      <Plus className="ml-auto group-data-[state=open]/collapsible:hidden" />
                      <Minus className="ml-auto group-data-[state=closed]/collapsible:hidden" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  {item.items?.length ? (
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton asChild>
                              <Link href={subItem.url}>{subItem.title}</Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  ) : null}
                </SidebarMenuItem>
              </Collapsible>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
