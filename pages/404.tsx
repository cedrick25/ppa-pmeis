import { useRouter } from 'next/router'
import PageContainer from '../components/layouts/PageContainer'

const Custom404 = () => {
    const router = useRouter();

    return (
        <PageContainer>
            <div className="h-screen w-screen bg-gray-100 dark:bg-gray-800 flex items-center">
                <div className="container flex flex-col md:flex-row items-center justify-center px-5 text-gray-700 dark:text-warm-gray-100">
                    <div className="max-w-xl">
                        <h1 className="text-5xl font-dark font-bold">404</h1>
                        <p className="text-2xl md:text-3xl font-light leading-normal">Sorry we couldn't find this page.</p>
                        <p className="mb-8">But dont worry, you can find plenty of other things here.</p>

                        <button type="button" onClick={router.back} className="px-4 inline py-2 text-sm font-medium leading-5 shadow text-white transition-colors duration-150 border border-transparent rounded-lg focus:outline-none focus:shadow-outline-blue bg-emerald-500 active:bg-green-700 hover:bg-emerald-600">Go Back</button>
                    </div>
                </div>
            </div>
        </PageContainer>
    );
};

export default Custom404;