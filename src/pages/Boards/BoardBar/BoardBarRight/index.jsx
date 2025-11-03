import React from 'react'
import Button from '@mui/material/Button'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import Box from '@mui/material/Box'
import BoardBarRightGroupUser from './BoardBarRightGroupUser'
function BoardBarRight() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Button
        startIcon={<PersonAddIcon />}
        variant="outlined"
        sx={{
          bgcolor: 'transparent',
          color: 'white',
          borderColor: 'white',
          '&:hover': {
            bgcolor: 'primary.50',
            borderColor: 'white',
            backgroundColor: 'rgba(255, 255, 255, 0.1)'
          }
        }}
      >
        Invite
      </Button>

      <BoardBarRightGroupUser />
    </Box>
  )
}

export default BoardBarRight
