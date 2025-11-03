import TextField from '@mui/material/TextField'
import Box from '@mui/material/Box'
import React from 'react'
import SearchIcon from '@mui/icons-material/Search'
import InputAdornment from '@mui/material/InputAdornment'
import CloseIcon from '@mui/icons-material/Close'

function SearchInput() {
  const [SearchInputValue, setSearchInputValue] = React.useState('')

  return (
    <Box>
      <TextField
        id="outlined-search"
        label="Search ..."
        type="text"
        size="small"
        value={SearchInputValue}
        onChange={(event) => setSearchInputValue(event.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'white' }} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <CloseIcon
                sx={{
                  color: SearchInputValue ? 'white' : 'transparent',
                  fontSize: 'medium',
                  cursor: 'pointer'
                }}
                onClick={() => setSearchInputValue('')}
              />
            </InputAdornment>
          )
        }}
        sx={{
          minWidth: 120,
          maxWidth: 170,
          '& label': { color: 'white' },
          '& input': { color: 'white' },
          '& label.Mui-focused': { color: 'white' },
          '& .MuiOutlinedInput-root': {
            '& fieldset': { borderColor: 'white' },
            '&:hover fieldset': { borderColor: 'white' },
            '&.Mui-focused fieldset': { borderColor: 'white' }
          }
        }}
      />
    </Box>
  )
}

export default SearchInput
