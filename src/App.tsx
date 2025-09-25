import { ThemeProvider } from "./components/theme-provider"
import { Button } from "@/components/ui/button"
import { MyDropdownMenu } from "./components/mydropdownmenu"
import { LoginCard } from "./components/login-card"
import { MyCarousel } from "./components/carousel"
import { MyContextMenu } from "./components/my-context-menu"
import { ModeToggle } from "./components/mode-toggle"
 
function App() {
  return (
    <div className='flex p-3 gap-3'>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Button variant={"ghost"}>Knapp</Button>
      <MyDropdownMenu />
      <ModeToggle />
      <LoginCard />
      <MyCarousel />
      <MyContextMenu />

      </ThemeProvider>
    </div>
  )
}
 
export default App
