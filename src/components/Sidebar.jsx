import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Avatar,
  Tooltip,
  IconButton,
  Chip,
} from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import InboxIcon from '@mui/icons-material/Inbox'
import DashboardIcon from '@mui/icons-material/Dashboard'
import PeopleIcon from '@mui/icons-material/People'
import SettingsIcon from '@mui/icons-material/Settings'
import AddIcon from '@mui/icons-material/Add'
import FolderIcon from '@mui/icons-material/Folder'
import StarIcon from '@mui/icons-material/Star'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import { useState } from 'react'

const navItems = [
  { label: 'Home', icon: <HomeIcon fontSize="small" /> },
  { label: 'Inbox', icon: <InboxIcon fontSize="small" />, badge: 3 },
  { label: 'My Work', icon: <DashboardIcon fontSize="small" /> },
]

const spaces = [
  { name: 'Design', color: '#FF6B6B' },
  { name: 'Engineering', color: '#4ECDC4' },
  { name: 'Marketing', color: '#FFE66D' },
  { name: 'Product', color: '#A29BFE' },
]

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState('My Work')

  return (
    <Box
      sx={{
        width: 240,
        bgcolor: '#1E1E2E',
        color: '#C9D1D9',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        flexShrink: 0,
      }}
    >
      {/* Workspace Header */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar sx={{ bgcolor: '#7B68EE', width: 32, height: 32, fontSize: 14, fontWeight: 700 }}>
          D
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" fontWeight={700} color="#fff">
            Daniela's Workspace
          </Typography>
          <Typography variant="caption" color="#8B949E">
            Free Plan
          </Typography>
        </Box>
        <KeyboardArrowDownIcon fontSize="small" sx={{ color: '#8B949E' }} />
      </Box>

      <Divider sx={{ borderColor: '#30363D' }} />

      {/* Main Nav */}
      <List dense sx={{ px: 1, pt: 1 }}>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={activeItem === item.label}
              onClick={() => setActiveItem(item.label)}
              sx={{
                borderRadius: 2,
                color: activeItem === item.label ? '#fff' : '#8B949E',
                bgcolor: activeItem === item.label ? '#7B68EE22' : 'transparent',
                '&:hover': { bgcolor: '#ffffff10', color: '#fff' },
                '&.Mui-selected': { bgcolor: '#7B68EE33' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 32, color: 'inherit' }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: 13, fontWeight: activeItem === item.label ? 600 : 400 }}
              />
              {item.badge && (
                <Chip
                  label={item.badge}
                  size="small"
                  sx={{ height: 18, fontSize: 10, bgcolor: '#7B68EE', color: '#fff', fontWeight: 700 }}
                />
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ borderColor: '#30363D', my: 1 }} />

      {/* Spaces */}
      <Box sx={{ px: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="caption" color="#8B949E" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
          Spaces
        </Typography>
        <Tooltip title="Add space">
          <IconButton size="small" sx={{ color: '#8B949E', '&:hover': { color: '#fff' } }}>
            <AddIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      <List dense sx={{ px: 1, flex: 1, overflow: 'auto' }}>
        {spaces.map((space) => (
          <ListItem key={space.name} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              sx={{
                borderRadius: 2,
                color: '#8B949E',
                '&:hover': { bgcolor: '#ffffff10', color: '#fff' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 32 }}>
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    bgcolor: space.color,
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary={space.name}
                primaryTypographyProps={{ fontSize: 13 }}
              />
            </ListItemButton>
          </ListItem>
        ))}

        {/* Favorites */}
        <Divider sx={{ borderColor: '#30363D', my: 1 }} />
        <Box sx={{ px: 1, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <StarIcon sx={{ fontSize: 14, color: '#8B949E' }} />
          <Typography variant="caption" color="#8B949E" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
            Favorites
          </Typography>
        </Box>
        <ListItem disablePadding>
          <ListItemButton sx={{ borderRadius: 2, color: '#8B949E', '&:hover': { bgcolor: '#ffffff10', color: '#fff' } }}>
            <ListItemIcon sx={{ minWidth: 32 }}>
              <FolderIcon fontSize="small" sx={{ color: '#8B949E' }} />
            </ListItemIcon>
            <ListItemText primary="Q2 Roadmap" primaryTypographyProps={{ fontSize: 13 }} />
          </ListItemButton>
        </ListItem>
      </List>

      {/* Bottom */}
      <Divider sx={{ borderColor: '#30363D' }} />
      <Box sx={{ p: 1.5 }}>
        <ListItemButton sx={{ borderRadius: 2, color: '#8B949E', '&:hover': { color: '#fff', bgcolor: '#ffffff10' } }}>
          <ListItemIcon sx={{ minWidth: 32, color: 'inherit' }}>
            <SettingsIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Settings" primaryTypographyProps={{ fontSize: 13 }} />
        </ListItemButton>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1, px: 1 }}>
          <Avatar sx={{ width: 28, height: 28, fontSize: 12, bgcolor: '#FF6B6B' }}>D</Avatar>
          <Box>
            <Typography variant="caption" color="#fff" display="block" fontWeight={600}>Daniela</Typography>
            <Typography variant="caption" color="#8B949E" display="block">Online</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
