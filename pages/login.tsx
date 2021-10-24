import PageContainer from '../components/layouts/PageContainer'
import Image from 'next/image'

import { signIn } from 'next-auth/client'
import { useState } from 'react';

import Alert from '../components/partials/Alert';

export default function SignIn() {
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [errors, setErrors] = useState([]);

    const onFormSubmit = e => {
        e.preventDefault();
    };

    const onChange = (e, callback) => {
        // Do not accept spaces
        if (e.currentTarget.value.includes(' '))
            e.currentTarget.value = e.currentTarget.value.replace(/\s/g, '');

        callback(e.target.value);
    };

    const validateForm = (e, callback) => {
        let validationErrors = [];

        if (!email) validationErrors.push('Email is required');
        if (!password) validationErrors.push('Password is required');

        setErrors(validationErrors);

        if (!validationErrors.length > 0 && callback !== undefined) {
            callback(e);
        }
    };

    const handleLogin = e => {
        e.preventDefault()
        signIn('credentials',
            {
                email,
                password,
                // The page where you want to redirect to after a 
                // successful login
                callbackUrl: `${window.location.origin}/`,
                // redirect: false,
            }
        )
        // .then((error) => console.log(error))
        // .catch((error) => console.log(error));
    };

    return (
        <>
            <header className="z-50 py-4 bg-white shadow-sm fixed w-full">
                <div className="container px-0 xl:px-28">
                    <div className="flex flex-nowrap px-4 md:px-5 items-center">
                        <Image
                            src="/images/logo.png"
                            height={72}
                            width={72}
                            alt="Logo"
                        />
                        <div className="flex flex-col justify-center pl-5">
                            <h1 className="text-xs text-black font-semibold uppercase">Republic of the Philippines</h1>
                            <h1 className="text-xs text-black font-semibold uppercase">Department of Justice</h1>
                            <h1 className="text-md text-black font-semibold uppercase">Parole and Probation Administration</h1>
                        </div>
                    </div>
                </div>
            </header>
            <main className="min-h-screen bg-gradient-to-tr from-green-200 to-gray-200 flex flex-col justify-center items-center py-5">
                <div className="mt-32 mb-10 mx-5">
                    <div className="w-full sm:w-120 mx-auto md:mx-40 bg-split-emerald-white shadow-md rounded-md px-0 md:px-7 py-7 flex flex-col items-stretch">
                        <div className="flex-grow flex flex-col justify-center text-center">
                            <h1 className="text-7xl font-semibold mb-2 text-white">PMEIS</h1>
                            <h1 className="font-semibold text-gray-100">Performance Monitoring and<br /> Evaluation Information System</h1>
                        </div>

                        {/* {(errors.length > 0) && <Alert type="error" title="Error" className="mt-5" showIcon={false}>{errors.map(err => <p className="mb-1" key={err}>{err.charAt(0).toUpperCase() + err.slice(1)}</p>)}</Alert>} */}

                        <div className="flex flex-row justify-center items-center bg-white rounded-md mt-5">
                            <div className="py-5 px-8 md:px-12 w-full">
                                {
                                    // <form className="mt-5 text-left"  onSubmit={e => validateForm(e, handleLogin)}>
                                    <form className="mt-5 text-left" onSubmit={handleLogin}>
                                        <label htmlFor="email" className="text-sm">Email</label>
                                        <input type="email"
                                            className="text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring"
                                            id="email"
                                            name="email"
                                            placeholder="user@probation.gov.ph"
                                            autoComplete="off"
                                            autoCapitalize="off"
                                            onChange={e => onChange(e, setEmail)}
                                            required
                                        />

                                        <div className="relative mt-5">
                                            <label htmlFor="password" className="text-sm">Password</label>
                                            <input type="password"
                                                className="text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring"
                                                id="password"
                                                name="password"
                                                placeholder="***************"
                                                autoComplete="off"
                                                autoCapitalize="off"
                                                onChange={e => onChange(e, setPassword)}
                                                required
                                            />
                                        </div>

                                        <button type="submit" className="w-full py-2 mt-6 font-medium text-white bg-emerald-500 focus:outline-none focus:ring rounded hover:bg-emerald-600">
                                            {/* {!signIn.isLoading ? 'Log in' : 'Loading...'} */}
                                            Log in
                                        </button>
                                    </form>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}


