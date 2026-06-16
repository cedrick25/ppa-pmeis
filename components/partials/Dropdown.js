
import classnames from 'classnames';

const Dropdown = ({ title, onClick, toggleClassName, dropdownClassName, children }) =>
    <div className="relative inline-block text-left dropdown">
        <button className={classnames('inline-flex justify-center w-full text-sm font-medium p-1 text-gray-700 transition duration-150 ease-in-out hover:text-emerald-500 focus:text-emerald-500 focus:outline-none', toggleClassName)}
            type="button" aria-haspopup="true" aria-expanded="true" onClick={onClick}>
            {title || <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>}
        </button>
        <div className="opacity-0 invisible dropdown-menu transition-all duration-300 transform origin-top-right -translate-y-2 scale-95">
            <div className={classnames('absolute right-0 mt-2 w-48 origin-top-right bg-white divide-y divide-gray-100 rounded-md border-t border-gray-100 shadow outline-none', dropdownClassName)} role="menu">
                {children || <div className="px-3 py-2">Content</div>}
            </div>
        </div>
    </div>

export default Dropdown;