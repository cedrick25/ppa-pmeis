import { ReactNode, MouseEventHandler } from 'react';
import cn from 'classnames';
import Link from './Link';
import TrashIcon from './icons/Trash';

interface Props {
    className?: string,
    children?: ReactNode,
    onClick?: MouseEventHandler<HTMLButtonElement>,
}

const DeleteLink = ({
    className = '',
    children = 'Delete',
    onClick = () => void 0,
}: Props) =>
    <Link
        className={cn('text-red-600', className)}
        onClick={onClick}
    >
        <div className="flex">
            <TrashIcon className="link-icon" />
            {children}
        </div>
    </Link>

export default DeleteLink;