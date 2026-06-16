import { ReactNode, MouseEventHandler } from 'react';
import cn from 'classnames';

interface Props {
    className?: string,
    children?: ReactNode,
    onClick?: MouseEventHandler<HTMLButtonElement>,
    type?: 'button' | 'submit' | 'reset' | undefined,
}

const Button = ({
    className = '', 
    children = 'Button',
    onClick = () => void 0,
    type = 'button',
    ...rest
}: Props) =>
    <button 
        type={type}
        className={cn('btn', className)}
        onClick={onClick}
        {...rest}
    >
        {children}
    </button>

export default Button;