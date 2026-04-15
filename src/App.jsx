import { Box } from '@mui/material'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import BoardView from './components/BoardView'

export default function App() {
  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar />
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <TopBar />
        <BoardView />
      </Box>
    </Box>
  )
}
