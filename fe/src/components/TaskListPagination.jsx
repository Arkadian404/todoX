import React from 'react'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "./ui/pagination"
import { cn } from "@/lib/utils"

const TaskListPagination = ({handleNext, handlePrevious, handlePageChange, page, totalPages}) => {
  const generatePages = () => {
    const pages = [];
    if (totalPages < 4) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (page <= 2) {
        pages.push(1, 2, 3, '...', totalPages);
      } else if (page >= totalPages - 1) {
        pages.push(1, '...', totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', page, '...', totalPages);
      }
    }
    return pages;
  }

  const pagesToRender = generatePages();


  return (
    <div className="flex justify-center mt-4">
      <Pagination className={undefined}>
        <PaginationContent className={undefined}>
          <PaginationItem>
            <PaginationPrevious  
              className={cn(
                "cursor-pointer",
                page === 1 && "ponter-events-none opacity-50"
              )}
              onClick={page === 1 ? undefined : handlePrevious} />
          </PaginationItem>

          {
              pagesToRender.map((pageNum, index) => (
                <PaginationItem key={index}>
                  {pageNum === '...' 
                    ? (<PaginationEllipsis className={undefined} />) 
                    : (
                        <PaginationLink
                          isActive={pageNum === page}
                          onClick={() => {
                            if (pageNum !== page) {
                              handlePageChange(pageNum)
                            }
                          }}
                          className="cursor-pointer"
                          > {pageNum}
                        </PaginationLink>
                      )
                  }
                </PaginationItem>
              ))
          }  

          <PaginationItem>
            <PaginationNext 
              className={cn(
                "cursor-pointer",
                page === 1 && "ponter-events-none opacity-50"
              )}
              onClick={page === 1 ? undefined : handleNext}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>  
    </div>
  )
}

export default TaskListPagination