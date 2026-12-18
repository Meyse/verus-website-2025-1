type CommunityMember = {
  name: string
}

export type CommunityListProps = {
  members: CommunityMember[]
}

const cellClassName =
  'min-w-0 border-l border-t border-gray-200 dark:border-gray-800'

// Static class names so Tailwind can see them. The last item stretches to
// the end of an incomplete row instead of leaving empty cells.
const lastItemSpan: Record<number, Record<number, string>> = {
  2: {2: 'col-span-2'},
  3: {2: 'md:col-span-2', 3: 'md:col-span-3'},
  4: {2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4'},
}

function getLastItemClassName(count: number) {
  return [2, 3, 4]
    .map((columns) => {
      const remainder = count % columns
      if (remainder !== 0) return lastItemSpan[columns][columns - remainder + 1]
      // Undo the smaller breakpoint's span when this one is already full
      return columns === 4
        ? 'lg:col-span-1'
        : columns === 3
          ? 'md:col-span-1'
          : ''
    })
    .filter(Boolean)
    .join(' ')
}

export function CommunityList({members}: CommunityListProps) {
  const lastItemClassName = getLastItemClassName(members.length)

  // Each cell draws its own top/left line; the -mt-px/-ml-px offset and the
  // clipping wrapper hide the outer edges, so any column count and any
  // incomplete last row render cleanly.
  return (
    <div className="overflow-hidden">
      <div className="-ml-px -mt-px grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {members.map((member, index) => (
          <div
            key={`${member.name}-${index}`}
            className={`${cellClassName} px-4 py-4 md:px-6 ${
              index === members.length - 1 ? lastItemClassName : ''
            }`}
          >
            <p className="truncate text-[14px] font-medium text-gray-700 dark:text-gray-300 md:text-[15px]">
              {member.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
