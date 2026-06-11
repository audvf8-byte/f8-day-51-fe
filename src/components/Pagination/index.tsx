import clsx from "clsx";
import Button from "../Button";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const handleFirstPage = () => onPageChange(1);
  const handleLastPage = () => onPageChange(totalPages);
  const handleNextPage = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };
  const handlePrevPage = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  return (
    <div className="flex justify-center items-center gap-2 mt-12">
      <Button
        onClick={handleFirstPage}
        className="px-8 py-[0.8rem] border-2 border-[#161616] rounded-xl bg-[#fdfdfb] text-[16px] font-semibold transition-all hover:bg-[#161616] hover:text-white"
        noShadow
        disabled={currentPage === 1}
      >
        First
      </Button>
      <Button
        onClick={handlePrevPage}
        className="px-8 py-[0.8rem] border-2 border-[#161616] rounded-xl bg-[#fdfdfb] text-[16px] font-semibold transition-all hover:bg-[#161616] hover:text-white"
        noShadow
        disabled={currentPage === 1}
      >
        &larr;
      </Button>

      {Array(totalPages)
        .fill(null)
        .map((_, index) => {
          const pageNum = index + 1;
          const isActive = currentPage === pageNum;

          return (
            <span
              key={pageNum}
              className={clsx(
                "flex items-center justify-center text-[16px] font-semibold h-[39px] w-[39px] rounded-[10px] transition-colors cursor-pointer",
                isActive ? "bg-[var(--color-primary)]" : "hover:bg-[#ccc]"
              )}
              onClick={() => onPageChange(pageNum)}
            >
              {pageNum}
            </span>
          );
        })}

      <Button
        onClick={handleNextPage}
        className="px-8 py-[0.8rem] border-2 border-[#161616] rounded-xl bg-[#fdfdfb] text-[16px] font-semibold transition-all hover:bg-[#161616] hover:text-white"
        noShadow
        disabled={currentPage === totalPages}
      >
        &rarr;
      </Button>
      <Button
        onClick={handleLastPage}
        className="px-8 py-[0.8rem] border-2 border-[#161616] rounded-xl bg-[#fdfdfb] text-[16px] font-semibold transition-all hover:bg-[#161616] hover:text-white"
        noShadow
        disabled={currentPage === totalPages}
      >
        Last
      </Button>
    </div>
  );
}

export default Pagination;
