import { Box, Typography, IconButton, Button, Chip } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import TaskCard from './TaskCard'

export default function BoardColumn({ column }) {
  return (
    <Box
      sx={{
        width: 280,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#F9FAFB',
        borderRadius: 3,
        border: '1px solid #E5E7EB',
        maxHeight: '100%',
        overflow: 'hidden',
      }}
    >
      {/* Column Header */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          borderBottom: '1px solid #E5E7EB',
          bgcolor: '#fff',
          borderRadius: '12px 12px 0 0',
        }}
      >
        <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: column.color, flexShrink: 0 }} />
        <Typography variant="body2" fontWeight={700} color="#111827" sx={{ flex: 1 }}>
          {column.title}
        </Typography>
        <Chip
          label={column.tasks.length}
          size="small"
          sx={{ height: 18, fontSize: 10, fontWeight: 700, bgcolor: '#F3F4F6', color: '#6B7280' }}
        />
        <IconButton size="small" sx={{ p: 0.5, color: '#9CA3AF' }}>
          <MoreHorizIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Tasks */}
      <Box sx={{ p: 1.5, flex: 1, overflowY: 'auto' }}>
        {column.tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </Box>

      {/* Add Task */}
      <Box sx={{ px: 1.5, pb: 1.5 }}>
        <Button
          fullWidth
          startIcon={<AddIcon />}
          size="small"
          sx={{
            textTransform: 'none',
            color: '#9CA3AF',
            justifyContent: 'flex-start',
            borderRadius: 2,
            fontSize: 13,
            '&:hover': { bgcolor: '#E5E7EB', color: '#374151' },
          }}
        >
          Add task
        </Button>
      </Box>
    </Box>
  )
}
