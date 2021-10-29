import { ReactNode } from 'react';
import cn from 'classnames';
import Link from './Link';
import TrashIcon from './icons/Trash';

interface Props {
    className: string,
    children: ReactNode,
}

export default ({ 
    className = '', 
    children = 'Delete',
    onClick = () => void 0,
}: Props) =>
    <Link 
        className={cn('text-red-600', className)}
        onClick={onClick}
    >
        <TrashIcon className="link-icon" />
        {children}
    </Link>