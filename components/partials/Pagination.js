import ReactPaginate from 'react-paginate';
import cn from 'classnames';

const Pagination = ({
    // Total number of rows
    itemCount,
    // Number of rows fetched
    itemLength,
    // Current page number
    pageNo,
    // Maximum number of items per page
    pageLength,
    // Total number of pages
    pageCount,
    // Page change callback
    onPageChange,
}) => {
    const start = ((pageNo - 1) * pageLength) + 1;
    const end = (start + itemLength) - 1;

    return (
        <div className="w-full flex justify-end overflow-x-auto md:overflow-visible">
            <div className="text-xs ml-2 mr-auto font-semibold text-gray-700 flex items-center">
                {itemCount > 1 && `${start} - ${end} of ${itemCount} items`}
            </div>

            <ReactPaginate
                containerClassName={'flex text-xs font-semibold shadow bg-white rounded-md'}
                pageClassName={'flex items-stretch text-gray-500 hover:text-gray-700'}
                pageLinkClassName={'px-3 py-2 mw-14 cursor-pointer hover:bg-gray-200 select-none'}
                activeClassName={'flex items-stretch'}
                activeLinkClassName={'px-3 py-2 text-white bg-emerald-500 mw-14 cursor-pointer hover:bg-emerald-500'}
                previousLabel={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                }
                previousClassName={'flex items-stretch text-gray-500'}
                previousLinkClassName={cn(
                    'px-3 py-2 mw-14 rounded-l select-none',
                    {
                        'hover:text-gray-700 hover:bg-gray-200 cursor-pointer ': pageNo !== 1,
                        'opacity-50 cursor-not-allowed ': pageNo === 1,
                    }
                )}
                nextLabel={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                }
                nextClassName={'flex items-stretch text-gray-500'}
                nextLinkClassName={cn(
                    'px-3 py-2 mw-14 rounded-r select-none',
                    {
                        'hover:text-gray-700 hover:bg-gray-200 cursor-pointer ': pageNo !== pageCount,
                        'opacity-50 cursor-not-allowed ': pageNo === pageCount,
                    }
                )}
                breakLabel={'...'}
                breakClassName={'text-gray-500 px-3 py-2 mw-14 cursor-pointer'}
                marginPagesDisplayed={2}
                // forcePage={pageNo / pageLength}
                pageRangeDisplayed={5}
                pageCount={pageCount}
                onPageChange={onPageChange}
            />
        </div>
    );
};

export default Pagination;