import packageJson from '../../package.json';
import Header from './Header';
import SideBar from './SideBar';
import Navigation from '../partials/Navigation';
import PageContainer from './PageContainer';
import Link from 'next/link';

import { useEffect } from 'react';
import { useSession } from 'next-auth/client';
import Image from 'next/image';
import { useRouter } from 'next/router';

export default function ProtectedRoute({ children, allowedRoles = ['FIELD_OFFICER'], title = packageJson.title }) {
    const [session] = useSession();
    const router = useRouter();

    useEffect(() => {
        if (
            !session
            || (
                allowedRoles
                && !Object.values(allowedRoles).every(x => session?.user?.roles.includes(x))
            )
        ) {
            router.push('/');
        }
    }, [])

    return (
        <PageContainer title={title}>
            <div className="flex h-screen bg-gray-100 overflow-x-hidden">
                <SideBar title={
                    <Link href="/">
                        <div className="flex items-center">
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
                    </main>
                </div>
            </div>

        </PageContainer>
    )
}
