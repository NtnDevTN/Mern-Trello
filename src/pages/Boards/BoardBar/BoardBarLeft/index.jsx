import React from 'react'
import DashboardIcon from '@mui/icons-material/Dashboard'
import VpnLockIcon from '@mui/icons-material/VpnLock'
import AddToDriveIcon from '@mui/icons-material/AddToDrive'
import BoltIcon from '@mui/icons-material/Bolt'
import FilterListIcon from '@mui/icons-material/FilterList'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import { capitalizeFirstLetter } from '~/utils/formatters'

const BoardBar_Menu_Style = {
  color: 'white',
  bgcolor: 'transparent',
  border: 'none',
  padding: '5px',
  borderRadius: '4px',
  '.MuiSvgIcon-root': {
    color: 'white'
  },
  '&:hover': {
    bgcolor: 'primary.50'
  }
}

function BoardBarLeft({ board }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Chip
        sx={BoardBar_Menu_Style}
        icon={<DashboardIcon />}
        label={capitalizeFirstLetter(board?.title)}
        clickable
      />
      <Chip
        sx={BoardBar_Menu_Style}
        icon={<VpnLockIcon />}
        label={capitalizeFirstLetter(board?.type)}
        clickable
      />
      <Chip
        sx={BoardBar_Menu_Style}
        icon={<AddToDriveIcon />}
        label="Add to google drive"
        clickable
      />
      <Chip
        sx={BoardBar_Menu_Style}
        icon={<BoltIcon />}
        label="Automation"
        clickable
      />
      <Chip
        sx={BoardBar_Menu_Style}
        icon={<FilterListIcon />}
        label="Filters"
        clickable
      />
    </Box>
  )
}

export default BoardBarLeft
