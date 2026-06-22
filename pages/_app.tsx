import '../styles/globals.css'
import '../utils/setupAxios'
import { useEffect, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import type { NextPage } from 'next'
import type { AppProps } from 'next/app'
import { SessionProvider } from 'next-auth/react'
// import { ReactQueryDevtools } from 'react-query/devtools';
import { QueryClient, QueryClientProvider } from 'react-query';

type NextPageWithLayout = NextPage & {
    getLayout?: (page: ReactElement) => ReactNode
}

type AppPropsWithLayout = AppProps & {
    Component: NextPageWithLayout
}

// Use the <Provider> to improve performance and allow components that call
// `useSession()` anywhere in your application to access the `session` object.
export default function App({ Component, pageProps }: AppPropsWithLayout) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        // Prevent request storms when the backend is temporarily failing.
                        retry: false,
                        refetchOnWindowFocus: false,
                    },
                },
            }),
    );

    // * Dark Mode
    // On page load or when changing themes, best to add inline in `head` to avoid FOUC
    useEffect(() => {
        const isDarkModeChosen = window.localStorage.theme === 'dark';
        const isOsThemeDark = (!('theme' in window.localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
        const isDarkModeEnabled = isDarkModeChosen || isOsThemeDark;

        document.documentElement.classList.toggle('dark', isDarkModeEnabled);
    }, []);

    // Use the layout defined at the page level, if available
    const getLayout = Component.getLayout ?? ((page) => page)

    return getLayout(
        <QueryClientProvider client={queryClient}>
            <SessionProvider
                refetchInterval={0}
                refetchOnWindowFocus={false}
                session={pageProps.session}
            >
                <Component {...pageProps} />
            </SessionProvider>
            {/* <ReactQueryDevtools initialIsOpen={false} /> */}
        </QueryClientProvider>
    )
}
