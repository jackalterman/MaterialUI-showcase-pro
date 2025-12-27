import React from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Stack, 
  Card, 
  CardContent, 
  Chip, 
  Avatar, 
  AvatarGroup,
  IconButton,
  Button,
  alpha
} from '@mui/material';
import { MoreHorizontal, Plus, Clock, MessageSquare, Paperclip } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  comments: number;
  attachments: number;
  members: string[];
  dueDate: string;
}

interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

const columns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    tasks: [
      {
        id: '1',
        title: 'Design System Update',
        description: 'Update the primary color palette and component tokens for the v2 release.',
        priority: 'High',
        comments: 4,
        attachments: 2,
        members: ['https://i.pravatar.cc/150?u=1', 'https://i.pravatar.cc/150?u=2'],
        dueDate: 'Oct 24'
      },
      {
        id: '2',
        title: 'User Interview Analysis',
        description: 'Review transcripts from last week\'s sessions with the marketing team.',
        priority: 'Medium',
        comments: 1,
        attachments: 5,
        members: ['https://i.pravatar.cc/150?u=3'],
        dueDate: 'Oct 26'
      }
    ]
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    tasks: [
      {
        id: '3',
        title: 'API Authentication',
        description: 'Implement JWT refresh tokens and secure cookie storage for the backend.',
        priority: 'High',
        comments: 12,
        attachments: 0,
        members: ['https://i.pravatar.cc/150?u=4', 'https://i.pravatar.cc/150?u=5', 'https://i.pravatar.cc/150?u=6'],
        dueDate: 'Oct 22'
      }
    ]
  },
  {
    id: 'review',
    title: 'Review',
    tasks: [
      {
        id: '4',
        title: 'Landing Page v1.2',
        description: 'Final review of the hero section animations and mobile responsiveness.',
        priority: 'Low',
        comments: 0,
        attachments: 3,
        members: ['https://i.pravatar.cc/150?u=7'],
        dueDate: 'Today'
      }
    ]
  },
  {
    id: 'done',
    title: 'Done',
    tasks: [
      {
        id: '5',
        title: 'Environment Setup',
        description: 'Configure Docker containers for the dev, staging, and production environments.',
        priority: 'Medium',
        comments: 8,
        attachments: 1,
        members: ['https://i.pravatar.cc/150?u=8', 'https://i.pravatar.cc/150?u=9'],
        dueDate: 'Completed'
      }
    ]
  }
];

const PriorityChip: React.FC<{ priority: Task['priority'] }> = ({ priority }) => {
  const colors = {
    High: 'error',
    Medium: 'warning',
    Low: 'info'
  } as const;
  
  return (
    <Chip 
      label={priority} 
      size="small" 
      color={colors[priority]} 
      variant="soft"
      sx={{ 
        height: 20, 
        fontSize: '0.65rem', 
        fontWeight: 800,
        borderRadius: '4px'
      }} 
    />
  );
};

const TaskCard: React.FC<{ task: Task }> = ({ task }) => (
  <Card 
    elevation={0}
    sx={{ 
      mb: 2, 
      border: '1px solid',
      borderColor: 'divider',
      borderRadius: 2,
      cursor: 'grab',
      transition: 'all 0.2s ease',
      '&:hover': {
        borderColor: 'primary.main',
        transform: 'translateY(-2px)',
        boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`
      }
    }}
  >
    <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <PriorityChip priority={task.priority} />
        <IconButton size="small" sx={{ p: 0.5 }}>
          <MoreHorizontal size={16} />
        </IconButton>
      </Box>
      
      <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
        {task.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ 
        mb: 2,
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }}>
        {task.description}
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <AvatarGroup max={3} sx={{ '& .MuiAvatar-root': { width: 24, height: 24, fontSize: '0.75rem' } }}>
          {task.members.map((m, i) => <Avatar key={i} src={m} />)}
        </AvatarGroup>
        
        <Stack direction="row" spacing={1.5} alignItems="center" color="text.secondary">
          {task.comments > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <MessageSquare size={14} />
              <Typography variant="caption">{task.comments}</Typography>
            </Box>
          )}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Clock size={14} />
            <Typography variant="caption" sx={{ fontWeight: 600 }}>{task.dueDate}</Typography>
          </Box>
        </Stack>
      </Box>
    </CardContent>
  </Card>
);

const KanbanShowcase: React.FC = () => {
  return (
    <Box sx={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.02em' }}>Task Board</Typography>
          <Typography color="text.secondary">Manage project workflows and team productivity.</Typography>
        </Box>
        <Button variant="contained" startIcon={<Plus size={18} />} sx={{ borderRadius: 2 }}>
          New Task
        </Button>
      </Box>

      <Box sx={{ 
        flexGrow: 1, 
        display: 'flex', 
        gap: 3, 
        overflowX: 'auto', 
        pb: 2,
        '&::-webkit-scrollbar': { height: 8 },
        '&::-webkit-scrollbar-thumb': { bgcolor: 'rgba(0,0,0,0.1)', borderRadius: 4 }
      }}>
        {columns.map((column) => (
          <Box 
            key={column.id} 
            sx={{ 
              minWidth: 320, 
              width: 320, 
              display: 'flex', 
              flexDirection: 'column',
              bgcolor: 'rgba(0,0,0,0.01)',
              borderRadius: 3,
              p: 2,
              border: '1px solid',
              borderColor: 'transparent'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, px: 1 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{column.title}</Typography>
                <Chip 
                  label={column.tasks.length} 
                  size="small" 
                  sx={{ 
                    height: 20, 
                    minWidth: 20, 
                    fontWeight: 700, 
                    bgcolor: 'rgba(0,0,0,0.05)',
                    border: 'none'
                  }} 
                />
              </Stack>
              <IconButton size="small">
                <Plus size={18} />
              </IconButton>
            </Box>

            <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
              {column.tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
              <Button 
                fullWidth 
                variant="text" 
                startIcon={<Plus size={16} />}
                sx={{ 
                  justifyContent: 'flex-start', 
                  color: 'text.secondary',
                  py: 1,
                  '&:hover': { bgcolor: 'rgba(0,0,0,0.03)' }
                }}
              >
                Add Task
              </Button>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default KanbanShowcase;