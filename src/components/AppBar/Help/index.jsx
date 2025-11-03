import Tooltip from '@mui/material/Tooltip'
import Box from '@mui/material/Box'
import React from 'react'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'

function Help() {
  return (
    <Tooltip title="Help">
      <HelpOutlineIcon sx={{ cursor: 'pointer', color: 'white' }} />
    </Tooltip>
  )
}

export default Help
