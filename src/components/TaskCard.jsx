import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Avatar,
  IconButton,
  LinearProgress,
  Tooltip,
} from '@mui/material'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutlineOutlined'
import AttachFileIcon from '@mui/icons-material/AttachFile'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'

const priorityConfig = {
  urgent: { label: 'Urgent', color: '#FF6B6B', bg: '#FF6B6B20' },
  high: { label: 'High', color: '#FF9F43', bg: '#FF9F4320' },
  medium: { label: 'Medium', color: '#7B68EE', bg: '#7B68EE20' },
  low: { label: 'Low', color: '#4ECDC4', bg: '#4ECDC420' },
}

const tagColors = {
  Design: { bg: '#A29BFE20', color: '#A29BFE' },
  Frontend: { bg: '#4ECDC420', color: '#4ECDC4' },
  Backend: { bg: '#FF9F4320', color: '#FF9F43' },
  Research: { bg: '#FF6B6B20', color: '#FF6B6B' },
  Bug: { bg: '#FF6B6B30', color: '#FF6B6B' },
  Feature: { bg: '#7B68EE20', color: '#7B68EE' },
}

export default function TaskCard({ task }) {
  const priority = priorityConfig[task.priority] || priorityConfig.medium

  return (
    <Card
      elevation={0}
      sx={{
        mb: 1.5,
        borderRadius: 2,
        border: '1px solid #E5E7EB',
        cursor: 'grab',
        transition: 'box-shadow 0.2s, transform 0.1s',
        '&:hover': {
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          transform: 'translateY(-1px)',
        },
      }}
    >
      <CardContent sx={{ p: '12px !important' }}>
        {/* Top row: priority + menu */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Chip
            label={priority.label}
            size="small"
            sx={{
              height: 18,
              fontSize: 10,
              fontWeight: 600,
              color: priority.color,
              bgcolor: priority.bg,
              border: 'none',
            }}
          />
          <IconButton size="small" sx={{ p: 0, color: '#9CA3AF', '&:hover': { color: '#111' } }}>
            <MoreHorizIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Title */}
        <Typography variant="body2" fontWeight={600} color="#111827" sx={{ mb: 1, lineHeight: 1.4 }}>
          {task.title}
        </Typography>

        {/* Tags */}
        {task.tags?.length > 0 && (
          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1.5 }}>
            {task.tags.map((tag) => {
              const tagStyle = tagColors[tag] || { bg: '#F3F4F6', color: '#6B7280' }
              return (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: 10,
                    fontWeight: 500,
                    bgcolor: tagStyle.bg,
                    color: tagStyle.color,
                  }}
                />
              )
            })}
          </Box>
        )}

        {/* Progress */}
        {task.progress !== undefined && (
          <Box sx={{ mb: 1.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">Progress</Typography>
              <Typography variant="caption" fontWeight={600} color="text.secondary">{task.progress}%</Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={task.progress}
              sx={{
                height: 4,
                borderRadius: 2,
                bgcolor: '#F3F4F6',
                '& .MuiLinearProgress-bar': { bgcolor: '#7B68EE', borderRadius: 2 },
              }}
            />
          </Box>
        )}

        {/* Footer */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
              <ChatBubbleOutlineIcon sx={{ fontSize: 13, color: '#9CA3AF' }} />
              <Typography variant="caption" color="text.secondary">{task.comments || 0}</Typography>
            </Box>
            {task.attachments > 0 && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                <AttachFileIcon sx={{ fontSize: 13, color: '#9CA3AF' }} />
                <Typography variant="caption" color="text.secondary">{task.attachments}</Typography>
              </Box>
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {task.dueDate && (
              <Typography variant="caption" color={task.overdue ? '#FF6B6B' : 'text.secondary'} fontWeight={task.overdue ? 600 : 400}>
                {task.dueDate}
              </Typography>
            )}
            <Tooltip title={task.assignee}>
              <Avatar sx={{ width: 22, height: 22, fontSize: 10, bgcolor: task.assigneeColor || '#7B68EE' }}>
                {task.assignee?.[0]}
              </Avatar>
            </Tooltip>
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}
