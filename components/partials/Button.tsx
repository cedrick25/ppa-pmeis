import { ReactNode } from 'react';
import cn from 'classnames';

interface Props {
    className: string,
    children: ReactNode,
}

export default ({
    className = '', 
    children = 'Button',
    onClick = () => void 0,
    type = 'button',
}: Props) =>
    <button 
        type={type}
        className={cn('btn', className)}
        onClick={onClick}
    >
        {children}
    </button>