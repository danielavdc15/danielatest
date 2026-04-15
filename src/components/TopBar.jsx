import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  InputBase,
  IconButton,
  Button,
  Avatar,
  AvatarGroup,
  Divider,
  Tooltip,
  Chip,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import FilterListIcon from '@mui/icons-material/FilterList'
import GroupByIcon from '@mui/icons-material/ViewModule'
import AddIcon from '@mui/icons-material/Add'
import NotificationsIcon from '@mui/icons-material/Notifications'
import ViewKanbanIcon from '@mui/icons-material/ViewKanban'
import ListIcon from '@mui/icons-material/List'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import { useState } from 'react'

const views = [
  { label: 'Board', icon: <ViewKanbanIcon fontSize="small" /> },
  { label: 'List', icon: <ListIcon fontSize="small" /> },
  { label: 'Calendar', icon: <CalendarMonthIcon fontSize="small" /> },
]

export default function TopBar() {
  const [activeView, setActiveView] = useState('Board')

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ bgcolor: '#fff', borderBottom: '1px solid #E5E7EB', color: '#111827' }}
    >
      <Toolbar sx={{ gap: 1, minHeight: '56px !important', px: 2 }}>
        {/* Project title */}
        <Box sx={{ display: 'flex', flexDirection: 'column', mr: 2 }}>
          <Typography variant="subtitle1" fontWeight={700} lineHeight={1.2}>
            Q2 Roadmap
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Engineering · Board
          </Typography>
        </Box>

        <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

        {/* View switcher */}
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          {views.map((view) => (
            <Button
              key={view.label}
              startIcon={view.icon}
              size="small"
              onClick={() => setActiveView(view.label)}
              sx={{
                textTransform: 'none',
                fontSize: 13,
                fontWeight: activeView === view.label ? 600 : 400,
                color: activeView === view.label ? '#7B68EE' : '#6B7280',
                bgcolor: activeView === view.label ? '#7B68EE15' : 'transparent',
                borderRadius: 2,
                px: 1.5,
                '&:hover': { bgcolor: '#7B68EE10' },
              }}
            >
              {view.label}
            </Button>
          ))}
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* Search */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            bgcolor: '#F3F4F6',
            borderRadius: 2,
            px: 1.5,
            py: 0.5,
            gap: 1,
            width: 200,
          }}
        >
          <SearchIcon fontSize="small" sx={{ color: '#9CA3AF' }} />
          <InputBase placeholder="Search tasks..." sx={{ fontSize: 13, flex: 1 }} />
        </Box>

        {/* Filters */}
        <Tooltip title="Filter">
          <IconButton size="small" sx={{ color: '#6B7280' }}>
            <FilterListIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Group by">
          <IconButton size="small" sx={{ color: '#6B7280' }}>
            <GroupByIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

        {/* Members */}
        <AvatarGroup max={3} sx={{ '& .MuiAvatar-root': { width: 28, height: 28, fontSize: 11 } }}>
          <Avatar sx={{ bgcolor: '#FF6B6B' }}>D</Avatar>
          <Avatar sx={{ bgcolor: '#4ECDC4' }}>A</Avatar>
          <Avatar sx={{ bgcolor: '#FFE66D', color: '#111' }}>M</Avatar>
          <Avatar sx={{ bgcolor: '#A29BFE' }}>J</Avatar>
        </AvatarGroup>

        {/* New Task */}
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          size="small"
          sx={{
            ml: 1,
            textTransform: 'none',
            fontWeight: 600,
            fontSize: 13,
            bgcolor: '#7B68EE',
            borderRadius: 2,
            '&:hover': { bgcolor: '#6A5ACD' },
          }}
        >
          New Task
        </Button>

        <Tooltip title="Notifications">
          <IconButton size="small" sx={{ color: '#6B7280', ml: 0.5 }}>
            <NotificationsIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  )
}
