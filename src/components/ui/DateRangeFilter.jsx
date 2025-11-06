import React, { useState, useEffect } from "react";
import DatePicker from "react-multi-date-picker";
import TimePicker from "react-multi-date-picker/plugins/time_picker";

import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { Box, HStack, IconButton, Text, Tooltip } from "@chakra-ui/react";
import { IoPlay, IoStop } from "react-icons/io5";
import { IoIosPause } from "react-icons/io";

const DateRangeFilter = ({ onDateChange, fromDate, setFromDate, toDate, setToDate, weekAgo, today, stopRequest, setStopRequest, Cameralength }) => {
  // Define today and 7 days ago in Jalali


  // ✅ This gets real Gregorian ISO string like '2025-06-07'
  const getGregorianDateTime = (dateObject) => {
    if (!dateObject) return null;

    const gregorian = new DateObject(dateObject).convert("gregorian");
    const jsDate = gregorian.toDate();
    return jsDate.toISOString(); // full format: 2025-12-25T13:20:15.000Z
  };

  useEffect(() => {
    onDateChange({
      from: getGregorianDateTime(weekAgo),
      to: getGregorianDateTime(today),
    });
  }, []);

  useEffect(() => {
    onDateChange({
      from: getGregorianDateTime(fromDate),
      to: getGregorianDateTime(toDate),
    });
  }, [toDate, fromDate])

  const handleFromDateChange = (date) => {
    setFromDate(date);
    onDateChange({
      from: getGregorianDateTime(date),
      to: getGregorianDateTime(toDate),
    });
  };

  const handleToDateChange = (date) => {
    console.log(date)
    setToDate(date);
    onDateChange({
      from: getGregorianDateTime(fromDate),
      to: getGregorianDateTime(date),
    });
  };

  return (
    <HStack style={{ display: "flex", gap: "1rem", margin: "1rem 0" }} w="100%" alignItems="start" justifyContent="space-between">
      <HStack>
        <Box as={HStack} height="35px" fontWeight={'bold'} alignItems={'center'} justifyContent={'start'}>
          <Text w={'fit-content'} fontSize={'12px'}> از تاریخ و ساعت:</Text>
          <DatePicker
            value={fromDate}
            onChange={handleFromDateChange}
            calendar={persian}
            locale={persian_fa}
            calendarPosition="bottom-right"
            plugins={[<TimePicker position="bottom" />]}
            format="YYYY/MM/DD HH:mm:ss"
            style={{ height: '35px', marginLeft: '15px', borderRadius: '12px' }}

          />
        </Box>
        <Box as={HStack} height="35px" fontWeight={'bold'} alignItems={'center'} justifyContent={'start'}>
          <Text w={'fit-content'} fontSize={'12px'}> تا تاریخ و ساعت:</Text>
          <DatePicker
            value={toDate}
            onChange={handleToDateChange}
            calendar={persian}
            locale={persian_fa}
            calendarPosition="bottom-right"
            plugins={[<TimePicker position="bottom" />]}
            format="YYYY/MM/DD HH:mm:ss"
            style={{ height: '35px', borderRadius: '12px' }}
          />
        </Box>
      </HStack>
      <HStack w={'fit-content'}>
        {Cameralength && <HStack w={'fit-content'}>
          <Text fontWeight={'bold'} fontSize={'14px'} w={'fit-content'}>تعداد کل دوربین ها:</Text>
          <Text fontWeight={'bold'}>{Cameralength || ''}</Text>
        </HStack>}
        <IconButton
          icon={stopRequest ? <IoPlay color="white" /> : <IoIosPause color="white" />}
          variant="solid"
          bgColor="#0F172A"
          borderRadius={'12px'}
          onClick={() => setStopRequest(!stopRequest)}
        />
      </HStack>
    </HStack>
  );
};

export default DateRangeFilter;
