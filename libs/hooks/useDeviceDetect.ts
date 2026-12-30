import { useEffect, useState } from "react";

const useDeviceDetect = (): string => {
  const [device, setDevice] = useState("desktop");

  useEffect(() => {
    const userAgent = navigator.userAgent;
    const mobileKeywords = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    setDevice(mobileKeywords.test(userAgent) ? "mobile" : "desktop");
  }, [device]);

  return device;
};

export default useDeviceDetect;
