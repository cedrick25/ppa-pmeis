import Link from 'next/link';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react'
import cn from 'classnames';

const Navigation = () => {
    const { data: session } = useSession();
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>,
            link: '/forms',
            title: 'Forms',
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>,
            link: '/personnel',
            title: 'Personnel',
            roles: ['FIELD_OFFICER', 'REGIONAL_DIRECTOR'],
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>,
            link: '/volunteerism',
            title: 'Volunteerism',
            children: [
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
                    </svg>,
                    link: '/applicants',
                    title: 'Applicants',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>,
                    link: '/volunteers',
                    title: 'VPAs',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>,
                    link: '/supervision-activities',
                    title: 'Supervision Activities',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>,
                    link: '/association-activities',
                    title: 'Association Activities',
                },
            ],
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
                    // roles: ['FIELD_OFFICER', 'REGIONAL_DIRECTOR', 'NATIONAL_DIRECTOR'],
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                    </svg>,
                    link: '/session-activities',
                    title: 'Session Activities',
                },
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
            ],
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 13l-7 7-7-7m14-8l-7 7-7-7" />
            </svg>,
            link: '/restorative-justice',
            title: 'Restorative Justice',
            children: [
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>,
                    link: '/processes-conducted',
                    title: 'Processes Conducted',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>,
                    link: '/activities-intervention',
                    title: 'Activities',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>,
                    link: '/restitutions',
                    title: 'Restitutions',
                },
            ],
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>,
            link: '/support-programs',
            title: 'Support Programs',
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 13l-7 7-7-7m14-8l-7 7-7-7" />
            </svg>,
            link: '/capability-building',
            title: 'Capability Building',
            children: [
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>,
                    link: '/cb-personnel',
                    title: 'Personnel',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>,
                    link: '/cb-vpa',
                    title: 'VPA',
                },
            ],
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 13l-7 7-7-7m14-8l-7 7-7-7" />
            </svg>,
            link: '/social-marketing',
            title: 'Social Marketing',
            children: [
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>,
                    link: '/information-dissemination',
                    title: 'Information Dissemination',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>,
                    link: '/meetings-participations',
                    title: 'Meetings / Participations',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>,
                    link: '/technical-assistance',
                    title: 'Technical Assistance',
                },
            ],
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>,
            link: '/resource-mobilization',
            title: 'Resource Mobilization',
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>,
            link: '/program-materials',
            title: 'Program and Materials',
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 13l-7 7-7-7m14-8l-7 7-7-7" />
            </svg>,
            link: '/support-function',
            title: 'Support Function',
            children: [
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>,
                    link: '/jail-decongestion',
                    title: 'Jail Decongestion',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>,
                    link: '/special-assignment',
                    title: 'Special Assignment',
                },
            ],
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>,
            link: '/support-of-ro-to-fo',
            title: 'Support of Regional Office to Field Office',
        },
        // {
        //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //     </svg>,
        //     link: '/tclp',
        //     title: 'TCLP Reports',
        //     children: [
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-a-1',
        //             title: 'Client\'s Involvement',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-a-2',
        //             title: 'Probationers',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-a-3',
        //             title: 'Parolees',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-a-4',
        //             title: 'Pardonees',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-a-5',
        //             title: 'JICLs',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-a-6',
        //             title: 'FTMDOs',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-a-7',
        //             title: 'Computation',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-a-8',
        //             title: 'Petitioners',
        //         },
        //     ],
        // },
        // {
        //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //     </svg>,
        //     link: '/rj',
        //     title: 'RJ Reports',
        //     children: [
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-b-1',
        //             title: 'Processes',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-b-2',
        //             title: 'Activities',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-i-b-3',
        //             title: 'Restitutions',
        //         },
        //     ],
        // },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>,
            link: '/download-reports',
            title: 'Download Reports',
            children: [
                // {
                //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                //     </svg>,
                //     link: '/reports/table-i-c-1',
                //     title: 'Recruitment',
                // },
                // {
                //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                //     </svg>,
                //     link: '/reports/table-i-c-2',
                //     title: 'VPA Status',
                // },
                // {
                //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                //     </svg>,
                //     link: '/reports/table-i-c-3',
                //     title: 'Supervision Activities',
                // },
                // {
                //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                //     </svg>,
                //     link: '/reports/table-i-c-4',
                //     title: 'VPA Assocation',
                // },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>,
                    link: '/field-office-iqpr',
                    title: 'Field Office Integrated Quarterly Performance Report',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>,
                    link: '/reports/vpa-monitoring',
                    title: 'VPA Monitoring',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>,
                    link: '/reports/vpa-socio-demographic',
                    title: 'VPA Socio Demographic',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>,
                    link: '/reports/vpa-database',
                    title: 'VPA Database',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>,
                    link: '/field-office-iqpr-summary-form',
                    title: 'Field Office IQPR Summary Form',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>,
                    link: '/regional-office-iqpr-consolidation-form',
                    title: 'Regional Office IQPR Consolidation Form',
                },
                {
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>,
                    link: '/agency-iqpr-consolidation-form',
                    title: 'Agency IQPR Consolidation Form',
                },
            ],
        },
        // {
        //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //     </svg>,
        //     link: '/reports/table-i-d',
        //     title: 'Support to Other Field Offices',
        // },
        // {
        //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //     </svg>,
        //     link: '/cb',
        //     title: 'Capability Building',
        //     children: [
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-ii-a-1',
        //             title: 'Personnel',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-ii-a-2',
        //             title: 'VPAs',
        //         },
        //     ],
        // },
        // {
        //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //     </svg>,
        //     link: '/sm',
        //     title: 'Social Marketing',
        //     children: [
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-iii-a-1',
        //             title: 'Information Dissemination',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-iii-a-2',
        //             title: 'Meetings/Participation',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-iii-a-3',
        //             title: 'Assitance/Outreach',
        //         },
        //     ],
        // },
        // {
        //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //     </svg>,
        //     link: '/reports/table-iv',
        //     title: 'Resource Mobilization',
        // },
        // {
        //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //     </svg>,
        //     link: '/reports/table-v',
        //     title: 'Programs and Materials',
        // },
        // {
        //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //     </svg>,
        //     link: '/sf',
        //     title: 'Support Function',
        //     children: [
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-vi-a-1',
        //             title: 'Jail Decongestion',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/table-vi-a-2',
        //             title: 'Special Assignment',
        //         },
        //     ],
        // },
        // {
        //     icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //     </svg>,
        //     link: '/rs',
        //     title: 'Regional Support',
        //     children: [
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/support-a',
        //             title: 'TC Activities',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/support-b',
        //             title: 'RJ Activities',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/support-c',
        //             title: 'VPA Activities',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/support-d',
        //             title: 'GAD Activities',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/support-e',
        //             title: 'PWD / SC',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/support-f',
        //             title: 'Other Activities',
        //         },
        //         {
        //             icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        //             </svg>,
        //             link: '/reports/consolidated',
        //             title: 'Regional IQPR Consolidated Report',
        //         },

        //     ],
        // },
    ];

    var mapItems = (items, isChildren = false) => items.map(item =>
        // (item.roles ? Object.values(item.roles).every(x => session?.user?.roles.includes(x)) : true)
        (item.roles ? Object.values(item.roles).every(x => session?.user?.roles && Object.values(session.user.roles).indexOf(x) > -1) : true)
        && <Link
            href={!item.children ? item.link : '#'}
            key={item.link}
        >
            <div>
                <div className={cn('flex items-center mx-3 px-3 py-3 mb-1 rounded text-sm font-semibold focus:outline-none transition-colors duration-150 -rounded-md', {
                    'text-gray-600': !isChildren && `/${paths[1]}` !== item.link,
                    'bg-cool-gray-100 text-emerald-500': ((!item.children || item.children.length <= 0) && `/${paths[1]}` === item.link) || `/${paths[1]}/${paths[2]}` === item.link,
                    'bg-white text-gray-500': `/${paths[1]}` !== item.link || item.children,
                    'hover:bg-gray-100 cursor-pointer': !item.children || item.children.length <= 0,
                })}
                >
                    {/* {item.icon} */}
                    {item.title}
                </div>
                {
                    item.children && <div className="ml-5">{mapItems(item.children, true)}</div>
                }
            </div>
        </Link>
    )

    return mapItems(navItems);
}

export default Navigation;