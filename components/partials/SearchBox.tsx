import { ChangeEventHandler } from 'react';
import cn from 'classnames';
import SearchIcon from './icons/Search';

interface SearchBoxProps {
    id?: string,
    name?: string,
    value: string,
    onChange: ChangeEventHandler<HTMLInputElement>,
    placeholder?: string,
    className?: string,
    disabled?: boolean
}

const SearchBox = ({ id, name, value, onChange, placeholder, className = '', disabled = false, ...rest }: SearchBoxProps) =>
    <div className={cn('flex group text-gray-800 relative w-full border-2  placeholder-gray-400 rounded-md px-3 py-2 ease-linear transition-all duration-20 shadow focus-within:border-emerald-400 focus-within:text-emerald-400 focus-within:shadow-none', {
        'border-white bg-white': !disabled,
        'border-gray-50 bg-gray-50 cursor-not-allowed': disabled,
    }, className)}>
        <label htmlFor="search">
            <SearchIcon className="h-5 w-4" />
        </label>

        <input type="text"
            className={cn('ml-3 focus:outline-none flex-grow text-gray-900', {
                'border-gray-50 bg-gray-50 cursor-not-allowed': disabled,
            })}
            id={id || 'search'}
            name={name || 'search'}
            placeholder={placeholder || 'Search'}
            value={value}
            onChange={onChange}
            autoComplete="off"
            autoCapitalize="off"
            disabled={disabled}
            {...rest}
        />
    </div>

export default SearchBox;