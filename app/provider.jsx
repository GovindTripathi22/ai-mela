"use client";

import React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { SidebarProvider } from "@/components/sidebar/context";
export function Provider({ children, ...props }) {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange {...props}>
            <SidebarProvider>
                <SidebarTrigger />
                <div>
                    {children}
                </div>
            </SidebarProvider>
        </NextThemesProvider>
    );
}
