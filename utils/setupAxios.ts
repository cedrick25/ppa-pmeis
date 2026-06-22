import axios from 'axios'
import { getSession } from 'next-auth/react'

axios.interceptors.request.use(async (config) => {
    const session = await getSession()

    if (session?.accessToken) {
        config.headers.Authorization = `Bearer ${session.accessToken}`
    }

    return config
})
