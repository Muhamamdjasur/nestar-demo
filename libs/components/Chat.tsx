import { Badge, Box, Stack } from "@mui/material";
import { styled } from "@mui/material/styles";
import CloseFullscreenIcon from "@mui/icons-material/CloseFullscreen";
import MarkChatUnreadIcon from "@mui/icons-material/MarkChatUnread";
import SendIcon from "@mui/icons-material/Send";
import { useRouter } from "next/router";
import { ChangeEvent, KeyboardEvent, useCallback, useEffect, useState } from "react";
import ScrollableFeed from "react-scrollable-feed";

const RippleBadge = styled(Badge)(() => ({
  "& .MuiBadge-badge": {
    backgroundColor: "#b4dcff8f",
    color: "#2c40bdd6",
    boxShadow: "0",
    "&::after": {
      position: "absolute",
      top: "0px",
      left: "0px",
      width: "100%",
      height: "100%",
      borderRadius: "50%",
      animation: "ripple 1.2s infinite ease-in-out",
      border: "2px solid #32c2c1",
      content: '""',
    },
  },
  "@keyframes ripple": {
    "0%": {
      transform: "scale(.8)",
      opacity: 1,
    },
    "100%": {
      transform: "scale(2.4)",
      opacity: 0,
    },
  },
}));

const Chat = () => {
  const router = useRouter();
  const [messageInput, setMessageInput] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [openButton, setOpenButton] = useState(false);
  // number of online users will come from the socket
  const onlineUsers: number = 0;

  /** LIFECYCLES **/
  useEffect(() => {
    setOpenButton(false);
    const timeoutId = setTimeout(() => {
      setOpenButton(true);
    }, 100);
    return () => clearTimeout(timeoutId);
  }, [router.pathname]);

  /** HANDLERS **/
  const handleOpenChat = () => {
    setOpen((prevState) => !prevState);
  };

  const getInputMessageHandler = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setMessageInput(e.target.value);
  }, []);

  const getKeyHandler = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key == "Enter") onClickHandler();
  };

  // messaging will be connected with the socket later
  const onClickHandler = () => {
    setMessageInput("");
  };

  return (
    <Stack className="chatting">
      {openButton ? (
        <button className="chat-button" onClick={handleOpenChat}>
          {open ? <CloseFullscreenIcon /> : <MarkChatUnreadIcon />}
        </button>
      ) : null}
      <Stack className={`chat-frame ${open ? "open" : ""}`}>
        <Box className={"chat-top"} component={"div"}>
          <div style={{ fontFamily: "Nunito" }}>Online Chat</div>
          <RippleBadge style={{ margin: "-18px 0 0 21px" }} badgeContent={onlineUsers} />
        </Box>
        <Box className={"chat-content"} id="chat-content" component={"div"}>
          <ScrollableFeed>
            <Stack className={"chat-main"}>
              <Box flexDirection={"row"} style={{ display: "flex" }} sx={{ m: "10px 0px" }} component={"div"}>
                <div className={"welcome"}>Welcome to Live chat!</div>
              </Box>
            </Stack>
          </ScrollableFeed>
        </Box>
        <Box className={"chat-bott"} component={"div"}>
          <input
            type={"text"}
            name={"message"}
            className={"msg-input"}
            placeholder={"Type message"}
            value={messageInput}
            onChange={getInputMessageHandler}
            onKeyDown={getKeyHandler}
          />
          <button className={"send-msg-btn"} onClick={onClickHandler}>
            <SendIcon style={{ color: "#fff" }} />
          </button>
        </Box>
      </Stack>
    </Stack>
  );
};

export default Chat;
