declare module '@hello-pangea/dnd' {
  import * as React from 'react'

  export type DropResult = any

  export const DragDropContext: React.FC<{ onDragEnd?: (result: DropResult) => void }>
  export const Droppable: any
  export const Draggable: any

  export default {}
}
