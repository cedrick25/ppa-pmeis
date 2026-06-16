import { ReactNode, MouseEventHandler } from 'react';
import cn from 'classnames';
import Link from './Link';
import PencilAltIcon from './icons/PencilAlt';

interface Props {
    className?: string,
    children?: ReactNode,
    onClick?: MouseEventHandler<HTMLButtonElement>,
}

const EditLink = ({ 
    className = '', 
    children = 'Edit',
    onClick = () => void 0,
}: Props) =>
    <Link 
        className={cn('text-emerald-600', className)}
        onClick={onClick}
    >
        <div className="flex">
            <PencilAltIcon className="link-icon" />
            {children}
        </div>
    </Link>

export default EditLink;