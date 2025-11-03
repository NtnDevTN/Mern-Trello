import React from 'react'
import AvatarGroup from '@mui/material/AvatarGroup'
import Avatar from '@mui/material/Avatar'
import Tooltip from '@mui/material/Tooltip'

function BoardBarRightGroupUser() {
  return (
    <AvatarGroup
      max={4}
      sx={{
        gap: '10px',
        '& .MuiAvatar-root': {
          width: 34,
          height: 34,
          fontSize: '12px',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          '& first-of-type': {
            bgcolor: '#a4b0de'
          }
        }
      }}
    >
      <Tooltip title="Ntn Dev">
        <Avatar alt="Ntn Dev" src="/static/images/avatar/1.jpg" />
      </Tooltip>
      <Tooltip title="Ntn Dev">
        <Avatar alt="Ntn Dev" src="/static/images/avatar/1.jpg" />
      </Tooltip>
      <Tooltip title="Ntn Dev">
        <Avatar alt="Ntn Dev" src="/static/images/avatar/1.jpg" />
      </Tooltip>
      <Tooltip title="Ntn Dev">
        <Avatar alt="Ntn Dev" src="/static/images/avatar/1.jpg" />
      </Tooltip>
      <Tooltip title="Ntn Dev">
        <Avatar alt="Ntn Dev" src="/static/images/avatar/1.jpg" />
      </Tooltip>
    </AvatarGroup>
  )
}

export default BoardBarRightGroupUser
