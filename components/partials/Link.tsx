import { ReactNode } from 'react';
import cn from 'classnames';

interface Props {
    className: string,
    children: ReactNode,
}

export default ({ 
    className = '', 
    children = 'Link',
    onClick = () => void 0,
    type = 'button',
}: Props) =>
    <button 
        type={type}
        className={cn('link', className)}
        onClick={onClick}
    >
        {children}
    </button>