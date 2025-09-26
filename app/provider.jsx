import React, { Children } from 'react'
import { ThemeProvider as NextThemesProvider } from "next-themes"

function provider() {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange {...props}>
            <div>{Children}</div>
        </NextThemesProvider>
    )
}

export default provider
