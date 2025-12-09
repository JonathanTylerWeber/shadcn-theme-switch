import { Button } from '@/components/ui/button'
import { ThemeProvider } from './contexts/ThemeContext'
import { ModeToggle } from './components/ModeToggle'

function App() {
  return (
    <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
      <ModeToggle />
      <div className='flex min-h-svh flex-col items-center justify-center'>
        <Button>Click me</Button>
      </div>
    </ThemeProvider>
  )
}

export default App
