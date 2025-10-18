declare module 'react-big-calendar' {
  import * as React from 'react'

  export type View = 'month' | 'week' | 'day' | 'agenda' | string

  export interface Event {
    start: Date | string | number
    end: Date | string | number
    title?: string
    allDay?: boolean
    [key: string]: any
  }

  export interface CalendarProps {
    localizer?: any
    events?: Event[]
    startAccessor?: string | ((event: Event) => Date | string | number)
    endAccessor?: string | ((event: Event) => Date | string | number)
    style?: React.CSSProperties
    views?: View[] | { [key: string]: any }
    [key: string]: any
  }

  export class Calendar extends React.Component<CalendarProps> {}
  export function momentLocalizer(moment?: any): any

  // Navigate enum (NEXT/PREV/TODAY) to match library exports
  export enum Navigate {
    PREV = 'PREV',
    NEXT = 'NEXT',
    TODAY = 'TODAY'
  }

  export default Calendar
}
