"use client";

import CustomErrorBoundary from "@/components/ErrorBoundary";
import Footer from "@/components/Footer";
import Header from "@/components/navbar/Header";
import PageLoader from "@/components/PageLoader";
import SplashScreen from "@/components/SplashScreen";
import { MenuProvider } from "@/context/MenuContext";
import { Suspense } from "react";
import { Toaster } from "react-hot-toast";
import { UserProvider } from "@/context/UserContext";

export default function ClientLayout({ children }) {
  return (
    <>
      {/* Google Tag Manager */}
      <script dangerouslySetInnerHTML={{__html: `
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-563Q5G8V');
      `}} />
      {/* End Google Tag Manager */}
      
      {/* Google Tag Manager (noscript) */}
      <noscript>
        <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-563Q5G8V"
          height="0" width="0" style={{display:'none',visibility:'hidden'}}></iframe>
      </noscript>
      {/* End Google Tag Manager (noscript) */}
      <UserProvider>
        <MenuProvider>
          <CustomErrorBoundary>
            <PageLoader />

            <div>
               <Header />
              <Suspense fallback={<SplashScreen />}>{children}</Suspense>
              <Toaster position="top-right" />
               <Footer />
            </div>
          </CustomErrorBoundary>
        </MenuProvider>
      </UserProvider>
    </>
  );
}
