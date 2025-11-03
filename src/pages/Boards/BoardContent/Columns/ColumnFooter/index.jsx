import React from 'react'
import Tooltip from '@mui/material/Tooltip'
import AddCardIcon from '@mui/icons-material/AddCard'
import Button from '@mui/material/Button'
import DragHandleIcon from '@mui/icons-material/DragHandle'
import Box from '@mui/material/Box'

const COLUMN_FOOTER_HEIGHT = '56px'

function ColumnFooter() {
  return (
    <Box
      sx={{
        height: COLUMN_FOOTER_HEIGHT,
        p: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      <Button startIcon={<AddCardIcon />}>Add new card</Button>
      <Tooltip title="Drag to move">
        <DragHandleIcon sx={{ cursor: 'pointer' }} />
      </Tooltip>
    </Box>
  )
}

export default ColumnFooter
