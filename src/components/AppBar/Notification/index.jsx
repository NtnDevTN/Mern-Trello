import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import React from 'react'
import Badge from '@mui/material/Badge';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone'

function Notification() {
  return (
    <Box>
      <Tooltip title="Notification">
          <Badge color="warning" variant="dot" sx={{ cursor: 'pointer' }}>
            <NotificationsNoneIcon sx={{ color: 'white' }} />
          </Badge>
        </Tooltip>
    </Box>
  )
}

export default Notification
