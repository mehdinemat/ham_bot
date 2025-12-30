import { Box, Text } from "@chakra-ui/react";
import React, { useEffect, useRef, useState } from "react";

const Header = () => {
  return (
    <Box h={"100vh"} bgColor={"#173060"}>
      <Text color={"white"}>
        لورم ایپسوم یک متن ساختگی استاندارد در صنعت چاپ و طراحی گرافیک است که
        برای پر کردن فضا. لورم ایپسوم یک متن ساختگی استاندارد در صنعت چاپ و
        طراحی گرافیک است.
      </Text>
    </Box>
  );
};

export default Header;
