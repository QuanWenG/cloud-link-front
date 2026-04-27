import { Pagination } from "@heroui/react";
import { useDispatch } from "react-redux";
import { setNewsPage } from "@/store/modules/newsSlice";

export function PaginationWithEllipsis({ page, totalPages }) {
  const dispatch = useDispatch();
  const safeTotalPages = Math.max(totalPages || 1, 1);
  const setPage = (nextPage) => dispatch(setNewsPage(nextPage));

  const getPageNumbers = () => {
    const pages = [];
    pages.push(1);

    if (page > 3) {
      pages.push("ellipsis");
    }

    const start = Math.max(2, page - 1);
    const end = Math.min(safeTotalPages - 1, page + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (page < safeTotalPages - 2) {
      pages.push("ellipsis");
    }

    if (safeTotalPages > 1) {
      pages.push(safeTotalPages);
    }
    return pages;
  };

  return (
    <div className="w-full max-w-2xs overflow-x-auto sm:max-w-full">
      <Pagination className="justify-center">
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous
              isDisabled={page === 1}
              onPress={() => setPage(page - 1)}
            >
              <Pagination.PreviousIcon />
              <span>上一页</span>
            </Pagination.Previous>
          </Pagination.Item>

          {getPageNumbers().map((p, i) =>
            p === "ellipsis" ? (
              <Pagination.Item key={`ellipsis-${i}`}>
                <Pagination.Ellipsis />
              </Pagination.Item>
            ) : (
              <Pagination.Item key={p}>
                <Pagination.Link
                  isActive={p === page}
                  onPress={() => setPage(p)}
                >
                  {p}
                </Pagination.Link>
              </Pagination.Item>
            )
          )}

          <Pagination.Item>
            <Pagination.Next
              isDisabled={page === safeTotalPages}
              onPress={() => setPage(page + 1)}
            >
              <span>下一页</span>
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </div>
  );
}
