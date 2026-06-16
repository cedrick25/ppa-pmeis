import { ReactNode, MouseEventHandler } from 'react';
import cn from 'classnames';
import Button from './Button';
import PlusIcon from './icons/Plus';

interface Props {
    className?: string,
    children?: ReactNode,
    onClick?: MouseEventHandler<HTMLButtonElement>,
}

const CreateButton = ({
    className = '',
    children = 'Add New',
    onClick = () => void 0,
}: Props) =>
    <Button
        className={cn('pl-2 pr-4 text-white shadow bg-emerald-500 hover:bg-emerald-600', className)}
        onClick={onClick}
    >
        <PlusIcon className="h-5 w-5 mr-2" />
        {children}
    </Button>

export default CreateButton;