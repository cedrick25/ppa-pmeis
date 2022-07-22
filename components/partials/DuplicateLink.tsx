import { ReactNode, MouseEventHandler } from 'react';
import cn from 'classnames';
import Link from './Link';
import DocumentDuplicateIcon from './icons/DocumentDuplicate';

interface Props {
    className?: string,
    children?: ReactNode,
    onClick?: MouseEventHandler<HTMLButtonElement>,
}

const DuplicateLink = ({
    className = '',
    children = 'Clone',
    onClick = () => void 0,
}: Props) =>
    <Link
        className={cn('text-emerald-600', className)}
        onClick={onClick}
    >
        <div className="flex">
            <DocumentDuplicateIcon className="link-icon" />
            {children}
        </div>
    </Link>

export default DuplicateLink;