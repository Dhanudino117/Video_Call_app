import React, { useEffect } from "react";
import { ZIM } from "zego-zim-web";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const App = () => {
  const userID = "user" + Math.floor(Math.random() * 1000);
  const userName = "react_" + userID;
  const appID = 1501117906;
  const serverSecret = "96855b497dd4e7600f698e745742a4b0";
  const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    null,
    userID,
    userName
  );

  useEffect(() => {
    const zp = ZegoUIKitPrebuilt.create(TOKEN);
    zp.addPlugins({ ZIM });
  }, [TOKEN]);

  return (
    <div>
      <h1 className="text-4xl ">Video Call App</h1>
    </div>
  );
};

export default App;
