import { useRef, useEffect, useState } from "react";
import { Skeleton } from "antd";


type Size = "large" | "medium" | "small";

export interface TelegramUserAuth {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date: number;
  hash: string;
}

interface TelegramAuthWidgetProps {
  botUsername: string;
  size?: Size;
  onAuth: (user: TelegramUserAuth) => void;
}


function TelegramAuthWidget({
  botUsername,
  size = "large",
  onAuth,
}: TelegramAuthWidgetProps) {
  const telegramWrapperRef = useRef<HTMLDivElement>(null);
  const [isWidgetLoading, setIsWidgetLoading] = useState(true);

  useEffect(() => {
    const globalWindow = window as Window &
      typeof globalThis & {
        handleTelegramAuth?: (user: TelegramUserAuth) => void;
      };
    globalWindow.handleTelegramAuth = (user) => {
      console.log('handled auth')
      onAuth(user);
    };
    const scriptElement = document.createElement("script");
    scriptElement.src = "https://telegram.org/js/telegram-widget.js?22";
    scriptElement.setAttribute("data-telegram-login", botUsername);
    scriptElement.setAttribute("data-size", size);
    scriptElement.setAttribute("data-onauth", "handleTelegramAuth(user)");
    scriptElement.async = true;
    scriptElement.onload = () => setIsWidgetLoading(false);
    if (telegramWrapperRef.current) {
      telegramWrapperRef.current.innerHTML = "";
      telegramWrapperRef.current.appendChild(scriptElement);
    }
  }, [botUsername, size, onAuth]);

  return (
    <>
      {isWidgetLoading && (
        <Skeleton.Button
          active
          size="large"
          shape="round"
          style={{
            width: "200px",
            height: "46px",
          }}
        />
      )}
      <div
        ref={telegramWrapperRef}
        style={{
          display: isWidgetLoading ? "none" : "block",
        }}
      ></div>
    </>
  );
}


export default TelegramAuthWidget;
