import React from 'react'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import ColumnHeaderMoreOption from './ColumnHeaderMoreOption'

const COLUMN_HEADER_HEIGHT = '50px'

function ColumnHeader({ column }) {
  return (
    <Box
      sx={{
        height: COLUMN_HEADER_HEIGHT,
        p: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontSize: '1rem',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        {column?.title}
      </Typography>

      <ColumnHeaderMoreOption />
    </Box>
  )
}

export default ColumnHeader
