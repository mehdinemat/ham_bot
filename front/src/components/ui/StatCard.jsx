import {
  Box,
  Icon,
  Image,
  Spinner,
  Stat,
  StatHelpText,
  StatLabel,
  StatNumber,
} from "@chakra-ui/react";
import { FaUsers, FaMale, FaFemale } from "react-icons/fa";
import {
  Shoulder1,
  Shoulder2,
  Shoulder3,
  Belly1,
  Belly2,
  Belly3,
  Leg1,
  Leg2,
  Leg3,
  Hijab,
  NoHijab,
  LowHijab,
  Elbow1,
  Elbow2,
  Elbow3,
  Thigh1,
  Thigh2,
  Chest1,
  Chest2,
  Chest3,
} from "../../assets/icons/local-icons";
import { Fragment } from "react";
import { GiForearm } from "react-icons/gi";
import { MdSms } from "react-icons/md";
import { TbMessage2Filled } from "react-icons/tb";
import { BiSolidMessageDots } from "react-icons/bi";

const config = {
  total: { icon: FaUsers, color: "blue.500" },
  men: { icon: FaMale, color: "cyan.500" },
  women: { icon: FaFemale, color: "pink.400" },
  hijab: { icon: Hijab, color: "green.500" },
  noHijab: { icon: NoHijab, color: "red.500" },
  partial: { icon: LowHijab, color: "orange.400" },
  sms: { icon: MdSms, color: "purple.500" },
  sms_1: { icon: BiSolidMessageDots, color: "purple.500" },
  sms_2: { icon: TbMessage2Filled, color: "purple.500" },

  upperBodyNudity: { icon: Shoulder1, color: "purple.500" },
  upperBodyCoverage: { icon: Shoulder2, color: "teal.500" },
  upperBodyHidden: { icon: Shoulder3, color: "blue.500" },

  midBodyNudity: { icon: Belly1, color: "yellow.500" },
  midBodyCoverage: { icon: Belly2, color: "cyan.500" },
  midBodyHidden: { icon: Belly3, color: "pink.500" },

  lowerBodyNudity: { icon: Leg1, color: "gray.500" },
  lowerBodyCoverage: { icon: Leg2, color: "green.500" },
  lowerBodyHidden: { icon: Leg3, color: "red.500" },

  chestNudity: { icon: Chest1, color: "purple.500" },
  chestPartial: { icon: Chest2, color: "teal.500" },
  chestCoverage: { icon: Chest3, color: "blue.500" },

  handNudity: { icon: GiForearm, color: "red.500" },
  handPartial: { icon: GiForearm, color: "orange.500" },
  handCoverage: { icon: GiForearm, color: "green.500" },

  legNudity: { icon: Leg3, color: "red.500" },
  legPartial: { icon: Leg1, color: "gray.500" },
  legCoverage: { icon: Leg2, color: "green.500" },

  bellyNudity: { icon: Belly1, color: "yellow.500" },
  bellyPartial: { icon: Belly2, color: "cyan.500" },
  bellyCoverage: { icon: Belly3, color: "pink.500" },

  armNudity: { icon: Elbow1, color: "red.500" },
  armPartial: { icon: Elbow2, color: "orange.500" },
  armCoverage: { icon: Elbow3, color: "green.500" },

  thighNudity: { icon: Thigh1, color: "purple.500" },
  thighPartial: { icon: Thigh2, color: "teal.500" },
  thighCoverage: { icon: Thigh2, color: "blue.500" },
};

function StatCard({
  hasBgColor = true,
  label,
  value,
  helpText,
  type = "total",
  up_stream_per_minutes,
  isLoadingChart,
  nonUniqueCount,
  percent = true,
  titleSize = "lg",
}) {
  const { icon, color } = config[type] || config.total;

  const isString = typeof icon === "string";

  return (
    <Box
      p={5}
      borderRadius="30px"
      border={hasBgColor && "1px"}
      borderColor={
        hasBgColor &&
        `${color.replace(".500", ".200")?.replace(".400", ".200")}`
      }
      bg={
        hasBgColor && `${color.replace(".500", ".50")?.replace(".400", ".50")}`
      }
      textAlign="center"
      alignItems={"center"}
      minH="fit-content"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      backdropFilter="blur(132px)"
      shadow={hasBgColor && "md"}
      _hover={{
        shadow: "xl",
        transform: "scale(1.03)",
        transition: "all 0.2s ease-in-out",
      }}
    >
      {isString ? (
        <Image src={icon} alt={label} w={10} h={10} mb={2} />
      ) : (
        <Icon as={icon} w={8} h={8} mb={2} color={color} />
      )}

      <Stat>
        <StatLabel fontWeight="bold" fontSize={titleSize} color={color}>
          {label}
        </StatLabel>

        {isLoadingChart ? (
          <Spinner />
        ) : (
          <Fragment>
            {up_stream_per_minutes != undefined ? (
              <StatNumber fontSize="4xl" color="gray.900">
                {up_stream_per_minutes != 0
                  ? (value / up_stream_per_minutes).toFixed(2)
                  : 0}
              </StatNumber>
            ) : (
              <StatNumber fontSize="4xl" color="gray.900">
                {value?.toLocaleString()}
              </StatNumber>
            )}

            {helpText && percent && (
              <StatHelpText
                fontSize="sm"
                color="gray.500"
                fontWeight={"bold"}
                mt={1}
              >
                {helpText}
              </StatHelpText>
            )}

            {nonUniqueCount && (
              <StatHelpText
                fontSize="sm"
                color="gray.700"
                fontWeight={"bold"}
                mt={1}
              >
                تعداد غیر مشابه:{" "}
                {up_stream_per_minutes != undefined
                  ? up_stream_per_minutes != 0
                    ? (nonUniqueCount / up_stream_per_minutes).toFixed(2)
                    : 0
                  : nonUniqueCount?.toLocaleString()}
              </StatHelpText>
            )}
          </Fragment>
        )}
      </Stat>
    </Box>
  );
}

export default StatCard;
