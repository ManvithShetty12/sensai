
import {Inter } from "next/font/google";
import { dark } from '@clerk/themes'
import { Toaster } from "@/components/ui/sonner"

// important inter
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import Header from "@/components/ui/Header";
import { ClerkProvider } from "@clerk/nextjs";

const inter=Inter({subsets:["latin"]});

export const metadata = {
  title: "Senai-AI Carrer Coach",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    // why this under another flower bracet
     <ClerkProvider appearance={
      {theme:dark,}
     }>
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className}`}
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* header */}
             
            <Header/>
            <main className="min-h-screen">{children}</main>
             <Toaster richColors />
            {/* footer */}
            <footer className="bg-muted py-12">
              <div className="container mx-auto px-4 text-center text-gray-200">
                <p>this the resume project</p>
              </div>
            </footer>
          </ThemeProvider>
      </body>
    </html>
    </ClerkProvider>
  );
}
