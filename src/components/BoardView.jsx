import { Box, Button } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import BoardColumn from './BoardColumn'

const columns = [
  {
    id: 'backlog',
    title: 'Backlog',
    color: '#9CA3AF',
    tasks: [
      {
        id: 1,
        title: 'Redesign onboarding flow for new users',
        priority: 'medium',
        tags: ['Design', 'Research'],
        comments: 4,
        attachments: 2,
        dueDate: 'Apr 20',
        assignee: 'Daniela',
        assigneeColor: '#FF6B6B',
        progress: 20,
      },
      {
        id: 2,
        title: 'Write API documentation for v2 endpoints',
        priority: 'low',
        tags: ['Backend'],
        comments: 1,
        attachments: 0,
        dueDate: 'Apr 28',
        assignee: 'Marco',
        assigneeColor: '#4ECDC4',
      },
    ],
  },
  {
    id: 'todo',
    title: 'To Do',
    color: '#7B68EE',
    tasks: [
      {
        id: 3,
        title: 'Implement dark mode support across all components',
        priority: 'high',
        tags: ['Frontend', 'Feature'],
        comments: 7,
        attachments: 1,
        dueDate: 'Apr 16',
        assignee: 'Alex',
        assigneeColor: '#A29BFE',
        progress: 0,
      },
      {
        id: 4,
        title: 'Set up CI/CD pipeline with GitHub Actions',
        priority: 'urgent',
        tags: ['Backend'],
        comments: 2,
        attachments: 0,
        dueDate: 'Apr 14',
        assignee: 'Jorge',
        assigneeColor: '#FFE66D',
        overdue: true,
      },
      {
        id: 5,
        title: 'Create component library documentation',
        priority: 'medium',
        tags: ['Design', 'Frontend'],
        comments: 3,
        attachments: 4,
        dueDate: 'Apr 22',
        assignee: 'Daniela',
        assigneeColor: '#FF6B6B',
      },
    ],
  },
  {
    id: 'inprogress',
    title: 'In Progress',
    color: '#FF9F43',
    tasks: [
      {
        id: 6,
        title: 'Build board homepage (ClickUp-style)',
        priority: 'high',
        tags: ['Frontend', 'Feature'],
        comments: 12,
        attachments: 3,
        dueDate: 'Apr 15',
        assignee: 'Daniela',
        assigneeColor: '#FF6B6B',
        progress: 65,
      },
      {
        id: 7,
        title: 'Fix authentication token refresh bug',
        priority: 'urgent',
        tags: ['Bug', 'Backend'],
        comments: 5,
        attachments: 0,
        dueDate: 'Apr 14',
        assignee: 'Marco',
        assigneeColor: '#4ECDC4',
        overdue: true,
      },
    ],
  },
  {
    id: 'review',
    title: 'In Review',
    color: '#4ECDC4',
    tasks: [
      {
        id: 8,
        title: 'Mobile responsive layout for dashboard',
        priority: 'medium',
        tags: ['Frontend', 'Design'],
        comments: 9,
        attachments: 5,
        dueDate: 'Apr 13',
        assignee: 'Alex',
        assigneeColor: '#A29BFE',
        progress: 90,
      },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    color: '#10B981',
    tasks: [
      {
        id: 9,
        title: 'User authentication with JWT',
        priority: 'high',
        tags: ['Backend', 'Feature'],
        comments: 6,
        attachments: 1,
        dueDate: 'Apr 10',
        assignee: 'Jorge',
        assigneeColor: '#FFE66D',
        progress: 100,
      },
      {
        id: 10,
        title: 'Design system color tokens',
        priority: 'low',
        tags: ['Design'],
        comments: 2,
        attachments: 2,
        dueDate: 'Apr 8',
        assignee: 'Daniela',
        assigneeColor: '#FF6B6B',
        progress: 100,
      },
    ],
  },
]

export default function BoardView() {
  return (
    <Box
      sx={{
        flex: 1,
        overflow: 'auto',
        p: 2.5,
        display: 'flex',
        gap: 2,
        alignItems: 'flex-start',
        bgcolor: '#F5F6FA',
      }}
    >
      {columns.map((column) => (
        <BoardColumn key={column.id} column={column} />
      ))}

      {/* Add Column */}
      <Button
        startIcon={<AddIcon />}
        sx={{
          flexShrink: 0,
          textTransform: 'none',
          color: '#9CA3AF',
          fontWeight: 600,
          fontSize: 13,
          borderRadius: 3,
          border: '2px dashed #E5E7EB',
          px: 3,
          py: 1.5,
          alignSelf: 'flex-start',
          whiteSpace: 'nowrap',
          '&:hover': { borderColor: '#7B68EE', color: '#7B68EE', bgcolor: '#7B68EE08' },
        }}
      >
        Add Column
      </Button>
    </Box>
  )
}
