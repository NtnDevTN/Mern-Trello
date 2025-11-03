import Box from '@mui/material/Box'
import React, { useEffect, useState } from 'react'
import Columns from './Columns'
import { mapOrder } from '~/utils/sorts'
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  MouseSensor,
  TouchSensor
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'

const ACTIVE_DRAG_ITEM_TYPE = {
  COLUMN: 'ACTIVE_DRAG_ITEM_TYPE_COLUMN',
  CARD: 'ACTIVE_DRAG_ITEM_TYPE_CARD'
}

function BoardContent({ board }) {
  // const pointerSensor = useSensor(PointerSensor, {
  //   activationConstraint: { distance: 8 }
  // })

  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: { distance: 8 }
  })

  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: { delay: 0, tolerance: 500 }
  })

  const sensors = useSensors(mouseSensor, touchSensor)

  const [orderedColumns, setOrderedColumns] = useState([])

  const [activeDragItemId, setActiveDragItemId] = useState(null)

  const [activeDragItemType, setActiveDragItemType] = useState(null)

  const [activeDragItemData, setActiveDragItemData] = useState(null)

  useEffect(() => {
    setOrderedColumns(mapOrder(board?.columns, board?.columnOrderIds, '_id'))
  }, [board])

  const handleDragStart = (event) => {
    console.log('DragStartEvent', event)

    setActiveDragItemId(event?.active?.id)
    setActiveDragItemType(
      event?.active?.data?.current?.columnId
        ? ' ACTIVE_DRAG_ITEM_TYPE.CARD'
        : 'ACTIVE_DRAG_ITEM_TYPE.COLUMN'
    )
    setActiveDragItemData(event.active.data)
  }

  const handleDragEnd = (event) => {
    console.log('DragEndEvent', event)

    const { over, active } = event

    if (!over || !active) return

    if (over?.id !== active?.id) {
      const activeIndex = orderedColumns.findIndex((c) => c._id === active?.id)
      const overIndex = orderedColumns.findIndex((c) => c._id === over?.id)
      const dndOrderedColumns = arrayMove(
        orderedColumns,
        activeIndex,
        overIndex
      )
      setOrderedColumns(dndOrderedColumns)
    }
  }

  return (
    <DndContext
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      sensors={sensors}
    >
      <Box
        className="board-content"
        sx={{
          bgcolor: (theme) =>
            theme.palette.mode === 'dark' ? '#34495e' : '#42a5f5',
          height: (theme) => theme.trello.boardContentHeight,
          width: '100%',
          p: '10px 0'
        }}
      >
        <Columns columns={orderedColumns} />
      </Box>
    </DndContext>
  )
}

export default BoardContent
