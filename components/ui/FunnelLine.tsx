import React from 'react'

export default function FunnelLine() {
  return (
    <div className="relative h-48 w-full">
      <div className="absolute left-0 top-1/2 h-[2px] w-3/5 -translate-y-1/2 bg-primary" />
      <div className="absolute left-[60%] top-1/2 h-[2px] w-1/5 -translate-y-1/2 bg-lines">
        <div className="h-full w-full animate-pulse bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      </div>
      <div className="absolute left-[80%] top-1/2 h-[2px] w-1/5 -translate-y-1/2 bg-lines" />
      <div className="absolute left-[60%] top-1/2 -translate-y-1/2">
        <div className="h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-yellow" />
      </div>
      <div className="absolute left-[82%] top-[40%] text-textSecondary">?</div>
      <div className="absolute left-[86%] top-[60%] text-textSecondary">?</div>
    </div>
  )
}
