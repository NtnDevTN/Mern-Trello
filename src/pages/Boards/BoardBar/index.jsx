import Box from '@mui/material/Box'
import BoardBarLeft from './BoardBarLeft'
import BoardBarRight from './BoardBarRight'

function BoardBar({ board }) {
  return (
    <Box
      sx={{
        width: '100%',
        bgcolor: (theme) =>
          theme.palette.mode === 'dark' ? '#34495e' : '#42a5f5',
        color: 'primary.main',
        height: (theme) => theme.trello.boardBarHeight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        paddingX: 2,
        borderBottom: '1px solid #ccc',
        overflow: 'auto',
        '&::-webkit-scrollbar-track': { m: 2 }
      }}
    >
      <BoardBarLeft board={board}/>

      <BoardBarRight />
    </Box>
  )
}

export default BoardBar
