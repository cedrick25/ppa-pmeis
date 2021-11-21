import cn from 'classnames';

interface Props {
    type?: string,
    className?: string,
    hasError?: boolean,
    autoComplete?: string,
    autoCapitalize?: string,
    isLoading?: boolean,
    disabled?: boolean,
    placeholder?: string,
    rest?: any,
}

const Input = ({
    type = 'text',
    className = '',
    hasError = false,
    autoComplete = 'off',
    autoCapitalize = 'off',
    isLoading = false,
    disabled = false,
    placeholder = '',
    ...rest
}: Props) =>
    <input
        type={type}
        className={cn('form-input', {
            'border-red-400 outline-none shadow-none': hasError,
            'border-gray-50 bg-gray-50 cursor-not-allowed': isLoading || disabled,
            className,
        })}
        autoComplete={autoComplete}
        autoCapitalize={autoCapitalize}
        placeholder={isLoading ? 'Loading...' : placeholder}
        disabled={disabled || isLoading}
        {...rest}
    />

export default Input;
