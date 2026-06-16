import cn from 'classnames'
import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'
import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import Dropdown from '../partials/Dropdown';

// The approach used in this component shows how to built a sign in and sign out
// component that works on pages which support both client and server side
// rendering, and avoids any flash incorrect content on initial page load.
export default function Header({ title, children }) {
    const { data: session } = useSession()
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsOpen(false);
        }
    }, [router.asPath]);

    return (
        <>
            <header className="z-50 py-4 bg-gradient-to-tr from-emerald-500 to-emerald-600 shadow-sm">
                <div className="w-full mx-auto flex flex-wrap px-4 md:px-5 items-center justify-between">
                    <div className="w-full relative flex justify-between lg:justify-end">
                        <button type="button"
                            aria-label="Toggle Menu"
                            onClick={() => setIsOpen(!isOpen)}
                            className={cn('navbar-toggle-x cursor-pointer text-xs leading-none py-1 border border-solid border-transparent bg-transparent block lg:hidden outline-none focus:outline-none', {
                                'collapsed': !isOpen
                            })}
                        >
                            <span className="icon-bar bg-white"></span>
                            <span className="icon-bar bg-white"></span>
                            <span className="icon-bar bg-white"></span>
                        </button>

                        <div className="block lg:hidden text-white text-xl font-semibold tracking-wider">
                            {title || <span className="inline-block mr-4 py-2 whitespace-no-wrap uppercase">Title</span>}
                        </div>

                        <span className="hidden lg:block text-sm mr-4 mt-1 font-semibold text-white">{session?.user?.username}</span>

                        <Dropdown
                            onClick={() => setIsOpen(false)}
                            toggleClassName="bg-gray-50 rounded-full shadow"
                            dropdownClassName="w-48"
                        >
                            <div className="px-4 py-3">
                                <p className="text-sm leading-5">Signed in as</p>
                                <p className="text-sm font-medium leading-5 text-gray-700 truncate">{session?.user?.username}</p>
                            </div>
                            <Link
                                href="/account-settings"

                            >
                                <div className="text-gray-700 flex justify-between w-full px-4 py-2 text-sm leading-5 text-left cursor-pointer hover:bg-cool-gray-50 rounded-b-md">
                                    Account Settings
                                </div>
                            </Link>
                            <a
                                href="/api/auth/signout"
                                className="text-gray-700 flex justify-between w-full px-4 py-2 text-sm leading-5 text-left cursor-pointer hover:bg-cool-gray-50 rounded-b-md"
                                onClick={(e) => {
                                    e.preventDefault()
                                    signOut()
                                }}
                            >
                                Sign out
                            </a>
                        </Dropdown>
                    </div>
                </div>
            </header>
            <aside className={cn('fixed inset-y-0 z-40 flex-shrink-0 w-64 mt-16 overflow-y-auto bg-white lg:hidden transition-all duration-300 transform origin-left', {
                // '-translate-x-64': !isOpen
                '-ml-64': !isOpen
            })}>
                <nav className="flex-grow md:block md:overflow-y-auto mt-3">
                    {children}
                </nav>
            </aside>
        </>
    )
}
