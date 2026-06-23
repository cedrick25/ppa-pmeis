import cn from 'classnames';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
    hasError?: boolean,
    isLoading?: boolean,
    rest?: any,
}

const Input = ({
    id = 'text',
    name = 'text',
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
        id={id}
        type={type}
        name={name}
        className={cn('form-input', {
            'border-red-400 outline-none shadow-none': hasError,
            'border-gray-50 bg-gray-50 cursor-not-allowed text-stone-400': isLoading || disabled,
        }, className)}
        autoComplete={autoComplete}
        autoCapitalize={autoCapitalize}
        placeholder={isLoading ? 'Loading...' : placeholder}
        disabled={disabled || isLoading}
        {...rest}
    />

export default Input;
