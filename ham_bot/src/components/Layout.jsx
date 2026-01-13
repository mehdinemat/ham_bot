import { Box, Container, useBreakpointValue } from "@chakra-ui/react";
import Header from "./Header";
import HeaderMobile from "./HeaderMobile";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import { createContext, useState } from "react";

export const AppContext = createContext({});

const Layout = ({ children }) => {
  const [step, setStep] = useState("home");
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <AppContext.Provider value={{ step, setStep, isExpanded, setIsExpanded }}>
      <Box
        bgColor={"#323753"}
        // backgroundImage="url('/bg.png')"
        backgroundSize="cover"
        backgroundPosition="start"
        backgroundRepeat="no-repeat"
        height={"100vh"}
        w={"100%"}
        overflowY={"hidden"}
      >
        <Header />
        <Box overflowX={"hidden"}>
          {/* Ensure content doesn't go under the fixed header */}
          <Outlet />
        </Box>
        {/* <Footer /> */}
      </Box>
    </AppContext.Provider>
  );
};

export default Layout;
