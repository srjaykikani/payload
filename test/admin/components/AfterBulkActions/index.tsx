'use client'

import { Button, useSelection } from '@payloadcms/ui'

export const AfterBulkActions = () => {
  const { count } = useSelection()

  if (count === 0) {
    return null
  }

  return (
    <Button
      aria-label="After Bulk Action"
      buttonStyle="none"
      id="after-bulk-action"
      onClick={() => {
        // eslint-disable-next-line no-console
        console.log('After bulk action clicked')
      }}
    >
      After Action
    </Button>
  )
}
