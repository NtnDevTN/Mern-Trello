import Box from '@mui/material/Box'
import Workspaces from './Menus/Workspaces'
import Recent from './Menus/Recent'
import Starred from './Menus/Starred'
import Template from './Menus/Templates'
import Button from '@mui/material/Button'
import Profile from './Menus/Profile'
import Brand from './Brand'
import SearchInput from './SearchInput'
import Notification from './Notification'
import Help from './Help'
import AppIcon from './AppIcon'
import SelectToggleMode from './SelectToggleMode'
import LibraryAddIcon from '@mui/icons-material/LibraryAdd'

function AppBar() {
  return (
    <Box
      px={2}
      sx={{
        width: '100%',
        height: (theme) => theme.trello.appBarHeight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        overflow: 'auto',
        '&::-webkit-scrollbar-track': { m: 2 },

        bgcolor: (theme) =>
          theme.palette.mode === 'dark' ? '#2c3e50' : '#1565c0'
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <AppIcon />
        <Brand />

        <Box sx={{ display: { md: 'flex', xs: 'none', gap: 1 } }}>
          <Workspaces />
          <Recent />
          <Starred />
          <Template />
          <Button
            variant="outlined"
            startIcon={<LibraryAddIcon />}
            sx={{
              color: 'white',
              borderColor: 'white',
              '&:hover': {
                borderColor: 'white',
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
              },
              marginLeft: 1
            }}
          >
            Create
          </Button>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <SearchInput />
        <SelectToggleMode />
        <Notification />
        <Help />
        <Profile />
      </Box>
    </Box>
  )
}

export default AppBar
