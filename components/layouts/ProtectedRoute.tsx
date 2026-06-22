import packageJson from '../../package.json';
import Header from './Header';
import SideBar from './SideBar';
import Navigation from '../partials/Navigation';
import PageContainer from './PageContainer';
import Link from 'next/link';

import { useEffect, useState, createContext, SetStateAction, Dispatch } from 'react';
import { signOut, useSession } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import axios from 'axios';
import dayjs from 'dayjs';
import { ALL_ROLES } from '../../utils/dropdown';
import ConfirmationModal from '../../components/partials/ConfirmationModal';

export const ModalContext = createContext<{
    modalState: string
    setModalState: Dispatch<SetStateAction<string>>
    isModalVisible: boolean
    setIsModalVisible: Dispatch<SetStateAction<boolean>>
    successMessage?: string | undefined
    setSuccessMessage: Dispatch<SetStateAction<string>> | Dispatch<SetStateAction<undefined>>
    errorMessage?: string | undefined
    setErrorMessage: Dispatch<SetStateAction<string>> | Dispatch<SetStateAction<undefined>>

} | null>(null);

export default function ProtectedRoute({
    children,
    allowedRoles = ALL_ROLES,
    title = packageJson.title
}) {
    const [modalState, setModalState] = useState('ERROR');
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [successMessage, setSuccessMessage] = useState();
    const [errorMessage, setErrorMessage] = useState();

    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        // console.log('allowedRoles', allowedRoles)
        // console.log('role', session?.userRole)
        // console.log('isAllowed', allowedRoles.includes(session?.userRole))

        if (status !== 'loading') {
            if (
                !session
                || (
                    allowedRoles
                    // && !Object.values(allowedRoles).every(x => session?.user?.roles.includes(x))
                    // && !Object.values(allowedRoles).every(x => session?.user?.roles && Object.values(session.user.roles).indexOf(x) > -1)
                    && !allowedRoles.includes(session?.userRole)
                )
            ) {
                router.push('/');
                // console.log(session)
                // console.log(status)
                // console.log('logged out')
            } else {
                axios.defaults.headers.common['Authorization'] = 'Bearer ' + session?.accessToken;

                const current = dayjs().unix()
                // const expiration = dayjs.unix(session.user.exp)
                const expiration = session.user.exp
                const isExpired = (expiration - current) <= 0// 20214000000 default milliseconds

                // console.log(session)
                // console.log(current)
                // console.log(expiration)
                // console.log(expiration.diff(current))
                // console.log(isExpired)
                if (isExpired) signOut()
            }
        }
        // console.log(session)
    }, [session, status])

    // console.log(axios.defaults.headers.common)

    if (status === 'loading') {
        return null
    }

    return (
        <ModalContext.Provider value={{ modalState, setModalState, isModalVisible, setIsModalVisible, successMessage, setSuccessMessage, errorMessage, setErrorMessage }}>
            <PageContainer title={title}>
                <div className="flex h-screen bg-gray-100 overflow-x-hidden">
                    <SideBar title={
                        <Link href="/">
                            <div className="flex items-center cursor-pointer">
                                <Image
                                    src="/images/logo.png"
                                    className="inline-block mr-3"
                                    height={36}
                                    width={36}
                                    alt="Logo"
                                />
                                <span className="ml-4 text-xl font-semibold tracking-wider text-emerald-500">
                                    {packageJson.title}
                                </span>
                            </div>
                        </Link>
                    }>
                        <Navigation />
                    </SideBar>

                    <div className="flex flex-col flex-1 overflow-x-hidden w-full">
                        <Header title={packageJson.title}>
                            <Navigation />
                        </Header>

                        {/* Body */}
                        <main className="h-full overflow-x-hidden overflow-y-auto px-5 py-10 md:px-10 lg:px-20" id="mainContainer">
                            {children}
                            <ConfirmationModal
                                modalState={modalState}
                                visible={isModalVisible}
                                successContent={successMessage}
                                errorContent={errorMessage}
                                onClose={() => setIsModalVisible(false)}
                            />
                        </main>
                    </div>
                </div>
            </PageContainer>
        </ModalContext.Provider>
    );
}
