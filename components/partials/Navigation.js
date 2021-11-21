import Link from 'next/link';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/client'
import cn from 'classnames';

const Navigation = () => {
    const [session] = useSession();
    const router = useRouter();
    const paths = router.pathname.split('/');

    const navItems = [
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>,
            link: '/dashboard',
            title: 'Dashboard',
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>,
            link: '/sessions',
            title: 'Sessions',
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>,
            link: '/personnel',
            title: 'Personnel',
            roles: ['FIELD_OFFICER', 'REGIONAL_DIRECTOR'],
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
            </svg>,
            link: '/volunteers',
            title: 'Volunteers',
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>,
            link: '/clients',
            title: 'Clients',
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>,
            link: '/system-settings',
            title: 'System Settings',
            children: [
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>,
                    link: '/quarters',
                    title: 'Quarters',
                    roles: ['FIELD_OFFICER', 'REGIONAL_DIRECTOR', 'NATIONAL_DIRECTOR'],
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                    </svg>,
                    link: '/session-activities',
                    title: 'Session Activities',
                },
                // {
                //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
                //     </svg>,
                //     link: '/treatment-categories',
                //     title: 'Treatment Categories',
                // },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>,
                    link: '/venues',
                    title: 'Venues',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>,
                    link: '/positions',
                    title: 'Positions',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                    </svg>,
                    link: '/offenses',
                    title: 'Offenses',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>,
                    link: '/rj-processes',
                    title: 'RJ Processes',
                },
            ],
        },
    ];

    var mapItems = items => items.map(item =>
        // (item.roles ? Object.values(item.roles).every(x => session?.user?.roles.includes(x)) : true)
        (item.roles ? Object.values(item.roles).every(x => session?.user?.roles && Object.values(session.user.roles).indexOf(x) > -1) : true)
        && <Link 
            href={!item.children ? item.link : '#'} 
            key={item.link}
        >
            <div>
                <div className={cn('flex items-center mx-3 px-3 py-3 mb-1 rounded-lg text-sm font-semibold focus:outline-none transition-colors duration-150 -rounded-md', {
                    'bg-cool-gray-50 text-emerald-500': `/${paths[1]}` === item.link,
                    'bg-white text-gray-500': `/${paths[1]}` !== item.link,
                    'hover:bg-gray-50 cursor-pointer': !item.children || item.children.length <= 0,
                })}
                >
                    {item.icon}
                    {item.title}
                </div>
                {
                    item.children && <div className="ml-5">{mapItems(item.children)}</div>
                }
            </div>
        </Link>
    )

    return mapItems(navItems);
}

export default Navigation;