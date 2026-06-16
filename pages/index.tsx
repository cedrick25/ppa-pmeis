import { useEffect, SyntheticEvent, Dispatch, SetStateAction } from 'react'
import PageContainer from '../components/layouts/PageContainer'
import { GetServerSideProps } from 'next'
import Image from 'next/image'

import { signIn, getSession } from 'next-auth/react'
import { useState } from 'react';
import { useRouter } from "next/router";

import Alert from '../components/partials/Alert';
import { useTimer } from 'react-timer-hook';
import classnames from 'classnames'
import { useMutation } from 'react-query'
import axios from 'axios'

export default function SignIn() {
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [error, setError] = useState('');
    const errors = {
        Signin: 'Try signing with a different account.',
        OAuthSignin: 'Try signing with a different account.',
        OAuthCallback: 'Try signing with a different account.',
        OAuthCreateAccount: 'Try signing with a different account.',
        EmailCreateAccount: 'Try signing with a different account.',
        Callback: 'Try signing with a different account.',
        OAuthAccountNotLinked: 'To confirm your identity, sign in with the same account you used originally.',
        EmailSignin: 'Check your email address.',
        // CredentialsSignin: 'Sign in failed. Check the details you provided are correct.',
        CredentialsSignin: 'Invalid OTP',
        default: 'Unable to sign in.',
    };


    const otpLength = 5;
    const otpExpiration = 300;
    const time = new Date();
    const expiryTimestamp = time.setSeconds(time.getSeconds() + otpExpiration);

    const [resendEnabled, setResendEnabled] = useState(false);

    const {
        minutes,
        seconds,
        restart: restartTimer,
    } = useTimer({
        expiryTimestamp,
        autoStart: true,
        onExpire: () => setResendEnabled(true)
    });

    const [otp, setOtp] = useState('');
    const [onOtp, setOnOtp] = useState(false);

    const validateOtp = e => {
        e.preventDefault();

        authenticate()
    };

    const authenticate = async (withoutOTP = false) => {
        const url = !withoutOTP ? 'api/user/otp/verify' : 'api/login'
        let params = {
            email, url,
            // The page where you want to redirect to after a 
            // successful login
            // callbackUrl: `${window.location.origin}/dashboard`,
            redirect: false,
        }

        if (!withoutOTP) {
            if (!otp) {
                setError('OTP is required');
            } else {
                params = { ...params, otp }
            }
        } else {
            params = { ...params, password }
        }

        const res = await signIn('credentials',
            { ...params }
        )
        // .then((error) => console.log(error))
        // .catch((error) => console.log(error));

        if (res?.error) setError(res.error)

        if (res?.url) router.push('/dashboard');
    }

    const verifyCredentials = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/login`, data), {
        onSuccess: res => {
            console.log(res)
            if (res.data.verifyUrl) {
                setError('')
                setOnOtp(true);
                resetTimer()
            } else {
                setError(res.data.message)
            }
        },
        onError: err => setError(err?.message)
    });

    const resendOtp = useMutation(emailAddress => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/otp/resend`, { emailAddress }));

    const router = useRouter();

    const [showLogin, setShowLogin] = useState(true);
    const [credentials, setCredentials] = useState([]);
    useEffect(() => {
        const { key } = router.query

        if (key) {
            const credentials = key.split('.');

            if (credentials.length === 2) {
                const email = atob(credentials[0])
                const password = atob(credentials[1])

                setEmail(email);
                handleLogin(email, password)
                setShowLogin(false); // Hide login for other lengths
            } else if (credentials.length === 3) {
                setShowLogin(true); // Show login if credentials length is 3
            } else {
                setShowLogin(false); // Hide login for other lengths
            }
        } else {
            setShowLogin(true);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [router.isReady]);

    // const onFormSubmit = e => {
    //     e.preventDefault();
    // };

    const onChange = (e: SyntheticEvent<EventTarget>, callback: Dispatch<SetStateAction<any>>) => {
        let value = e.currentTarget.value;

        // Do not accept spaces
        if (value.includes(' '))
            value = value.replace(/\s/g, '');

        callback(value);
    };

    // const validateForm = (e, callback: () => void) => {
    //     let validationErrors = [];

    //     if (!email) validationErrors.push('Email is required');
    //     if (!password) validationErrors.push('Password is required');

    //     setError](validationErrors);

    //     if (!validationErrors.length > 0 && callback !== undefined) {
    //         callback(e);
    //     }
    // };

    const resetTimer = () => {
        const time = new Date();
        time.setSeconds(time.getSeconds() + otpExpiration);
        restartTimer(time);
        setResendEnabled(false);
    }

    const submitForm = async (e: SyntheticEvent<EventTarget>) => {
        e.preventDefault()

        handleLogin(email, password)
    };

    const handleLogin = (emailAddress, password) => {
        if (emailAddress === 'nd@probation.gov.ph') {
            authenticate(true)
        } else {
            verifyCredentials.mutate({ emailAddress, password })
        }
    }

    return (
        <PageContainer>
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
                <div className="mt-32 mb-10 mx-0 md:mx-5">
                    <div className="w-full sm:w-120 mx-auto md:mx-40 bg-split-emerald-white shadow-md rounded-md px-4 md:px-7 py-7 flex flex-col items-stretch">
                        <div className="flex-grow flex flex-col justify-center text-center">
                            <h1 className="text-7xl font-semibold mb-2 text-white">PMEIS</h1>
                            <h1 className="font-semibold text-gray-100">Performance Monitoring and<br /> Evaluation Information System</h1>
                        </div>

                        {error && <Alert type="error" title="Error" className="mt-5" showIcon={false}>{errors[error] ?? error}</Alert>}

                        <div className="flex flex-row justify-center items-center bg-white rounded-md mt-5">
                            <div className="py-5 px-8 md:px-12 w-full">
                                {
                                    // <form className="mt-5 text-left"  onSubmit={e => validateForm(e, submitForm)}>
                                    !onOtp ? <form className="mt-5 text-left" onSubmit={submitForm}>
                                        <div className="text-center mb-2">
                                            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Restricted for Admin!</h2>
                                            <p className="text-sm text-gray-600">Please log in your account through UAMS</p>
                                        </div>

                                        {showLogin && (
                                            <div className='restrictlogin'>
                                                <label htmlFor="email" className="text-sm">Email</label>
                                                <input type="email"
                                                    className="text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring"
                                                    id="email"
                                                    name="email"
                                                    placeholder="fo@probation.gov.ph"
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
                                                    Log in
                                                </button>
                                            </div>
                                        )}
                                    </form> : <form className="mt-5 text-left" onSubmit={validateOtp}>
                                        <div className="flex justify-between">
                                            <label htmlFor="otp_validation" className="text-sm">Enter OTP</label>
                                            <button
                                                type="button"
                                                className={classnames({
                                                    'text-gray-500 cursor-not-allowed': !resendEnabled,
                                                    'text-black hover:text-blue-500': resendEnabled,
                                                }, 'text-sm')}
                                                onClick={() => {
                                                    resendOtp.mutate(email)
                                                    resetTimer()
                                                }}
                                            >Resend {!resendEnabled ? `in ${('0' + minutes).slice(-2)}:${('0' + seconds).slice(-2)}` : 'OTP'}</button>
                                        </div>
                                        <input type="text"
                                            className="text-black bg-gray-100 relative w-full border-0 placeholder-gray-400 rounded px-3 py-2 mt-2 ease-linear transition-all duration-150 shadow focus:outline-none focus:ring"
                                            id="otp_validation"
                                            name="otp_validation"
                                            value={otp}
                                            maxLength={otpLength}
                                            autoComplete="off"
                                            autoCapitalize="off"
                                            onChange={e => onChange(e, setOtp)}
                                            required
                                        />

                                        <button type="submit" className="w-full py-2 mt-6 font-medium text-white bg-emerald-500 focus:outline-none focus:ring rounded hover:bg-emerald-600">Submit</button>
                                    </form>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </PageContainer>
    )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
    const session = await getSession(context);

    if (session) {
        return {
            redirect: {
                destination: '/dashboard',
                permanent: false,
            },
        };
    }

    return {
        props: { session }
    }
}
