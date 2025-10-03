"use client";

import StoreProvider from "@/state/redux";
import React from "react";
import Auth from "./(auth)/auth-provider";
import { Authenticator } from "@aws-amplify/ui-react";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <StoreProvider>
        <Authenticator.Provider>
          <Auth>
            {children}
          </Auth>
        </Authenticator.Provider>
      </StoreProvider>
    </>
  )
}

export default Providers;