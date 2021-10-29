import { ReactNode } from 'react';
import cn from 'classnames';
import Link from './Link';
import PencilAltIcon from './icons/PencilAlt';

interface Props {
    className: string,
    children: ReactNode,
}

export default ({ 
    className = '', 
    children = 'Edit',
    onClick = () => void 0,
}: Props) =>
    <Link 
        className={cn('text-emerald-600', className)}
        onClick={onClick}
    >
        <PencilAltIcon className="link-icon" />
        {children}
    </Link>