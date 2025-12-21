'use client'

import { Button, useSelection } from '@payloadcms/ui'

export const BeforeBulkActions = () => {
  const { count } = useSelection()

  if (count === 0) {
    return null
  }

  return (
    <Button
      aria-label="Before Bulk Action"
      buttonStyle="none"
      id="before-bulk-action"
      onClick={() => {
        // eslint-disable-next-line no-console
        console.log('Before bulk action clicked')
      }}
    >
      Before Action
    </Button>
  )
}
