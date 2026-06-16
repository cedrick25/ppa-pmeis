// import { useState } from 'react'
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import jwt_decode from "jwt-decode"
import {
  HAS_REGION_DROPDOWN,
  HAS_FIELD_OFFICE_DROPDOWN,
} from "../../../utils/access"

// For more information on each option (and a full list of options) go to
// https://next-auth.js.org/configuration/options
export default NextAuth({
  // https://next-auth.js.org/configuration/providers
  providers: [
    CredentialsProvider({
      // The name to display on the sign in form (e.g. 'Sign in with...')
      name: "Credentials",
      // The credentials is used to generate a suitable form on the sign in page.
      // You can specify whatever fields you are expecting to be submitted.
      // e.g. domain, username, password, 2FA token, etc.
      // You can pass any HTML attribute to the <input> tag through the object.
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "fo@probation.gov.ph",
        },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials, req) {
        // Add logic here to look up the user from the credentials supplied
        // const user = { id: 1, name: 'J Smith', email: 'jsmith@example.com' }

        // const res = await fetch('http://localhost/transcription_api/User_accounts/login', {
        let params = {
          emailAddress: credentials.email,
        }

        if (typeof credentials.otp !== "undefined") {
          params = { ...params, otp: credentials.otp }
        } else {
          params = { ...params, password: credentials.password }
        }

        const res = await fetch(
          `${process.env.SERVICE_URL}/${credentials.url}`,
          {
            method: "POST",
            body: JSON.stringify({
              ...params,
            }),
            headers: { "Content-Type": "application/json" },
          }
        )

        console.log("res", res)

        const user = await res.json()

        // If no error and we have user data, return it
        if (res.ok && user.token) {
          // Any object returned will be saved in `user` property of the JWT
          // return user.payload
          return user
        }

        // If you return null or false then the credentials will be rejected
        return null

        // You can also Reject this callback with an Error or with a URL:
        // throw new Error('error message') // Redirect to error page
        // throw '/path/to/redirect'        // Redirect to a URL
      },
    }),
  ],
  // Database optional. MySQL, Maria DB, Postgres and MongoDB are supported.
  // https://next-auth.js.org/configuration/databases
  //
  // Notes:
  // * You must install an appropriate node_module for your database
  // * The Email provider requires a database (OAuth providers do not)
  database: process.env.DATABASE_URL,

  // The secret should be set to a reasonably long random string.
  // It is used to sign cookies and to sign and encrypt JSON Web Tokens, unless
  // a separate secret is defined explicitly for encrypting the JWT.
  secret: process.env.SECRET,

  session: {
    // Use JSON Web Tokens for session instead of database sessions.
    // This option can be used with or without a database for users/accounts.
    // Note: `jwt` is automatically set to `true` if no database is specified.
    jwt: true,

    // Seconds - How long until an idle session expires and is no longer valid.
    // maxAge: 30 * 24 * 60 * 60, // 30 days

    // Seconds - Throttle how frequently to write to database to extend a session.
    // Use it to limit write operations. Set to 0 to always update the database.
    // Note: This option is ignored if using JSON Web Tokens
    // updateAge: 24 * 60 * 60, // 24 hours
  },

  // JSON Web tokens are only used for sessions if the `jwt: true` session
  // option is set - or by default if no database is specified.
  // https://next-auth.js.org/configuration/options#jwt
  jwt: {
    // A secret to use for key generation (you should set this explicitly)
    // secret: 'INp8IvdIyeMcoGAgFGoA61DdBglwwSqnXJZkgz8PSnw',
    // Set to true to use encryption (default: false)
    // encryption: true,
    // You can define your own encode/decode functions for signing and encryption
    // if you want to override the default behaviour.
    // encode: async ({ secret, token, maxAge }) => {},
    // decode: async ({ secret, token, maxAge }) => {},
  },

  // You can define custom pages to override the built-in ones. These will be regular Next.js pages
  // so ensure that they are placed outside of the '/api' folder, e.g. signIn: '/auth/mycustom-signin'
  // The routes shown here are the default URLs that will be used when a custom
  // pages is not specified for that route.
  // https://next-auth.js.org/configuration/pages
  pages: {
    // signIn: '/auth/signin',  // Displays signin buttons
    // signOut: '/auth/signout', // Displays form with sign out button
    // error: '/auth/error', // Error code passed in query string as ?error=
    // verifyRequest: '/auth/verify-request', // Used for check email page
    // newUser: null // If set, new users will be directed here on first sign in
    signIn: "/", // Displays signin buttons
  },

  // Callbacks are asynchronous functions you can use to control what happens
  // when an action is performed.
  // https://next-auth.js.org/configuration/callbacks
  callbacks: {
    // async signIn(user, account, profile) { return true },
    // async redirect(url, baseUrl) { return baseUrl },
    // async session(session, user) { return session },
    // async jwt(token, user, account, profile, isNewUser) { return token }

    // async redirect(url, baseUrl) {
    //     // delete axios.defaults.headers.common['Authorization'];

    //     return baseUrl
    // }

    async session({ session, user, token }) {
      session.accessToken = token.accessToken
      session.user = token.user

      session.userId = token.user.roles.user_id
      session.userRole = token.user.roles.role
      session.hasRegionDropdown = HAS_REGION_DROPDOWN.includes(
        token.user.roles.role
      )
      session.hasFieldOfficeDropdown = HAS_FIELD_OFFICE_DROPDOWN.includes(
        token.user.roles.role
      )
      session.regionId = token.user.roles.region_id
      session.fieldOfficeId = token.user.roles.field_office_id

      return session
    },

    // Getting the JWT token from API response
    async jwt({ token, user }) {
      if (user) {
        // token.user = jwt_decode(user.payload.token)
        // token.accessToken = user.payload.token
        token.user = jwt_decode(user.token)
        token.accessToken = user.token
      }

      return token
    },
  },

  // Events are useful for logging
  // https://next-auth.js.org/configuration/events
  events: {},

  // Enable debug messages in the console if you are having problems
  debug: false,
})
