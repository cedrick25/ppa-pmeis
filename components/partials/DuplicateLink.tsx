import {
    ReactNode,
    useState,
    useContext
} from 'react';
import cn from 'classnames';
import Link from './Link';
import DocumentDuplicateIcon from './icons/DocumentDuplicate';
import ConfirmationModal from '../../components/partials/ConfirmationModal';
import axios from 'axios'
import { useMutation } from 'react-query';
import { ModalContext } from '../layouts/ProtectedRoute';
interface Props {
    url: string
    className?: string,
    children?: ReactNode,
    confirmationContent?: string,
    successContent?: string,
    callback?: Function
}

const DeleteLink = ({
    url,
    className = '',
    children = 'Clone',
    confirmationContent,
    successContent,
    callback
}: Props) => {
    const { setModalState, setIsModalVisible, setSuccessMessage, setErrorMessage } = useContext(ModalContext)
    const [isConfirmationModalVisible, setIsConfirmationModalVisible] = useState(false);

    const showConfirmation = () => setIsConfirmationModalVisible(true);

    const duplicateRow = useMutation(() => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}${url}`), {
        onSuccess: res => {
            if (!res.data.errors) {
                setModalState('SUCCESS');
                setSuccessMessage(successContent)
                if (typeof callback === 'function') callback();
            } else {
                setModalState('ERROR');
                setErrorMessage(res.data.message);
            }
        },
        onError: error => {
            const { message } = error.response.data;

            setModalState('ERROR');
            setErrorMessage(message);
        },
        onSettled: () => {
            setIsConfirmationModalVisible(false)
            setIsModalVisible(true)
        }
    });

    return (
        <>
            <Link
                className={cn('text-emerald-600', className)}
                onClick={showConfirmation}
            >
                <div className="flex">
                    <DocumentDuplicateIcon className="link-icon" />
                    {children}
                </div>
            </Link>
            <ConfirmationModal
                modalState={'CONFIRM'}
                visible={isConfirmationModalVisible}
                onConfirm={() => duplicateRow.mutate()}
                onClose={() => setIsConfirmationModalVisible(false)}
                confirmationContent={confirmationContent}
            />
        </>
    )
}


export default DeleteLink;