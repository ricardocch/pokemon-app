import React from 'react'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'

type PaginationProps = {
  totalPages: number
  currentPage: number
  onPageChange: (page: number) => void
}

const Pagination = ({ totalPages, currentPage, onPageChange }: PaginationProps) => {
  const buildPages = () => {
    const pages: Array<number | 'ellipsis'> = []

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i += 1) pages.push(i)
      return pages
    }

    pages.push(1, 2)

    if (currentPage <= 3) {
      pages.push(3)
      if (totalPages > 4) {
        pages.push('ellipsis', totalPages)
      } else if (totalPages === 4) {
        pages.push(4)
      }
      return pages
    }

    // Después de la página 3, 1 y 2 se mantienen, 3 se reemplaza por '...'
    pages.push('ellipsis')

    const maybeMid = Math.min(Math.max(currentPage, 4), totalPages - 2)
    if (!pages.includes(maybeMid)) {
      pages.push(maybeMid)
    }

     if(currentPage >= totalPages - 2) {
        pages.push(totalPages - 1,totalPages)
    }
    else if (maybeMid < totalPages ) {
      pages.push('ellipsis', totalPages)
    }

    return pages
  }

  const pagesToRender = buildPages()

  return (
    <div className="mt-12 flex items-center justify-center gap-2">
      <button
        className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
      >
        <ChevronLeftIcon />
      </button>

      {pagesToRender.map((item, index) =>
        item === 'ellipsis' ? (
          <span key={`ellipsis-${index}`} className="px-2 text-slate-400">
            ...
          </span>
        ) : (
          <button
            key={item}
            onClick={() => onPageChange(item)}
            className={`w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 font-medium ${
              currentPage === item
                ? 'bg-primary text-white'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {item}
          </button>
        )
      )}

      <button
        className="flex items-center gap-1 px-4 h-10 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
      >
        Next <ChevronRightIcon className="text-sm" />
      </button>
    </div>
  )
}

export default Pagination