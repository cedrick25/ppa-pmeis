import '../styles/globals.css'
import { useEffect } from 'react'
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
    const queryClient = new QueryClient();

    // * Dark Mode
    // On page load or when changing themes, best to add inline in `head` to avoid FOUC
    useEffect(() => {
        const isDarkModeChosen = window.localStorage.theme === 'dark';
        const isOsThemeDark = (!('theme' in window.localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
        const isDarkModeEnabled = isDarkModeChosen || isOsThemeDark;

        document.querySelector('html').classList.toggle('dark', isDarkModeEnabled);
    }, []);

    // Use the layout defined at the page level, if available
    const getLayout = Component.getLayout ?? ((page) => page)

    return getLayout(
        <QueryClientProvider client={queryClient}>
            <SessionProvider
                // Provider options are not required but can be useful in situations where
                // you have a short session maxAge time. Shown here with default values.
                options={{
                    // Client Max Age controls how often the useSession in the client should
                    // contact the server to sync the session state. Value in seconds.
                    // e.g.
                    // * 0  - Disabled (always use cache value)
                    // * 60 - Sync session state with server if it's older than 60 seconds
                    clientMaxAge: 0,
                    // Keep Alive tells windows / tabs that are signed in to keep sending
                    // a keep alive request (which extends the current session expiry) to
                    // prevent sessions in open windows from expiring. Value in seconds.
                    //
                    // Note: If a session has expired when keep alive is triggered, all open
                    // windows / tabs will be updated to reflect the user is signed out.
                    keepAlive: 0,
                }}
                session={pageProps.session}
            >
                <Component {...pageProps} />
            </SessionProvider>
            {/* <ReactQueryDevtools initialIsOpen={false} /> */}
        </QueryClientProvider>
    )
}
