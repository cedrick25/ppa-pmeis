import { ReactNode, MouseEventHandler } from 'react';
import cn from 'classnames';
import Link from './Link';
import EyeIcon from './icons/EyeOff';

interface Props {
    className?: string,
    children?: ReactNode,
    onClick?: MouseEventHandler<HTMLButtonElement>,
}

const ViewLink = ({
    className = '',
    children = 'View',
    onClick = () => void 0,
}: Props) =>
    <Link
        className={cn('text-emerald-600', className)}
        onClick={onClick}
    >
        <div className="flex items-center">
            <EyeIcon className="link-icon" />
            {children}
        </div>
    </Link>

export default ViewLink;