import SvgIcon from '@mui/material/SvgIcon';
import Box from '@mui/material/Box';
import React from 'react'
import Typography from '@mui/material/Typography';
import { ReactComponent as trelloLogo } from '~/assets/trello-logo.svg'

function Brand() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <SvgIcon
        component={trelloLogo}
        inheritViewBox
        sx={{ color: 'white', fontSize: '20px' }}
      />
      <Typography
        variant="span"
        sx={{
          fontSize: '1.2 rem',
          fontWeight: 'bold',
          color: 'white'
        }}
      >
        Trello
      </Typography>
    </Box>
  )
}

export default Brand
