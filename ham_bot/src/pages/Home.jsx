import {
  Badge,
  Box,
  Container,
  Flex,
  Heading,
  HStack,
  Image,
  Text,
  VStack,
} from "@chakra-ui/react";
import Header from "../layouts/Home/Header";
import SearchBox from "../components/Home/SearchBox";
import BodyBox from "../components/Home/BodyBox";
import Info from "../components/Home/Info";
import Facilitis from "../components/Home/Facilities";
import Exprience from "../components/Home/Exprience";
import { AppContext } from "../components/Layout";
import { useContext } from "react";
const Home = () => {
  return (
    <>
      <Container
        maxW={{
          base: "650px",
          md: "950px",
          lg: "100%",
          xl: "100%",
          "2xl": "100%",
        }}
        height={"100vh"}
        minH={"calc( 100vh - 110px )"}
        overflow={"hidden"}
      >
        <Header />
        {/* <SearchBox /> */}
        {/* <BodyBox /> */}
      </Container>
    </>
  );
};

export default Home;
