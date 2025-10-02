"use client"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { Ghost, Sun } from "lucide-react"

export function AppSidebar() {
  const { theme, setTheme } = useTheme()
  return (
    <Sidebar>
      <SidebarHeader >
      <div className="p-3">
      <div className="p-3 flex justify-between items-center">
        <div className="flex items-center gap-3">

          <Image src={'/logo.svg'} alt="logo" width={600} height={600}
            className="w- [40px] h- [40px]"
            />
          <h2 className="font-bold text-xl">AI Mela</h2>
        </div>
        <div>
          {theme == 'light' ? <Button variant={'ghost'} onClick={() => setTheme('dark')}><Sun /></Button>
            : <Button variant={'ghost'} onClick={() => setTheme('light')}><Moon /></Button>}
        </div>
      </div>
      <Button className='mt-7 w-full' size="lg">+ New Chat</Button>
            </div>
            </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <div className={'p-3'}>
        <h2 className="font-bold text-lg">Chat</h2>
        <p className="text-sm text-gray-400">Sign in to start chatting with multiple AI Models</p>
        </div>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div>
          <Button className={'w-full'} size={'lg'}><Ghost className="mr-2" />Sign in/Sign up</Button>
        </div>
      </SidebarFooter>

    </Sidebar>
  )
}