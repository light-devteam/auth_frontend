import { Typography, Spin } from "antd";
import faceControlSticker from "../../assets/lotties/face_control_1.json";

import Sticker from "../../components/sticker/Sticker.tsx";
import TelegramAuthWidget from "../../components/TelegramAuthWidget/TelegamAuthWidget.tsx";

import { initData } from "@telegram-apps/sdk";
import { useEffect, useState } from "react";
import getApi from "../../axiosAPIs";
import getFinferprint from "../../utils/getFingerprint.ts";

import "./Login.css";
import config from "../../config.ts";

const { Title } = Typography;

interface FingerprintData {
  visitor_id: string;
  user_agent: string;
  platform?: string;
  screen_resolution?: string;
  timezone?: string;
  vendor?: string;
  webgl_vendor?: string;
  webgl_renderer?: string;
  hardware_concurrency?: number;
  device_memory?: number;
  languages?: string;
}

function Login() {
  const [fpData, setFpData] = useState<FingerprintData | null>(null);
  const [checkState, setCheckState] = useState(0); // 0 -checking, 1 - error

  useEffect(() => {
    const setFinferprint = async () => {
      const fingerprint = await getFinferprint();
      if (fingerprint != undefined) {
        setFpData(fingerprint);
      }
    };
    setFinferprint();
  }, []);

  useEffect(() => {
    if (!fpData) return;
    const params = new URLSearchParams(window.location.search);
    let redirect = params.get("redirect") || "/";
    try {
      redirect = decodeURIComponent(redirect);
    } catch {
      redirect = "/";
    }
    let telegramInitData;
    try {
      initData.restore();
      telegramInitData = initData.raw();
    } catch {
      telegramInitData = null;
    }
    if (!telegramInitData) {
      const tgWebAppData = params.get("tgWebAppData") || null;
      if (tgWebAppData) {
        console.log(tgWebAppData);
        telegramInitData = tgWebAppData;
      } else {
        setCheckState(1);
        return;
      }
    }
    getApi("auth").post(
      "api/v1/auth/token",
      {
        provider_type: "telegram",
        credentials: {
          init_data: telegramInitData,
        },
      },
    )
    .then(() => window.location.replace(redirect))
    .catch((err) => {
      console.error("Auth failed:", err);
      setCheckState(1);
    });
  }, [fpData]);

  return (
    <div id="Login">
      { (checkState == 1) ?
        <>
          <div className="banner">
            <div className="sticker">
              <Sticker sticker={faceControlSticker} />
            </div>
            <Title level={4}>Мы не смогли Вас узнать, попробуйте войти</Title>
          </div>
          {fpData && (
            <TelegramAuthWidget
              botUsername={config.BOT_USERNAME}
              onAuth={async (auth_data) => {
                try {
                  const params = new URLSearchParams(window.location.search);
                  let redirect = params.get("redirect") || "/";
                  try {
                    redirect = decodeURIComponent(redirect);
                  } catch {
                    redirect = "/";
                  }
                  if (!fpData) {
                    console.error("Fingerprint not ready");
                    return;
                  }
                  const res = await getApi("auth").post(
                    "api/v1/auth/token",
                    {
                      provider_type: "telegram",
                      credentials: {
                        id: auth_data.id,
                        first_name: auth_data.first_name,
                        last_name: auth_data?.last_name,
                        username: auth_data?.username,
                        photo_url: auth_data?.photo_url,
                        auth_date: auth_data.auth_date.toString(),
                        hash: auth_data.hash,
                      },
                    },
                  );
                  console.log("Successfully auth:", res.data);
                  window.location.replace(redirect);
                } catch (err) {
                  console.error("Auth error:", err);
                  setCheckState(1);
                }
              }}
            />
          )}
        </>
        :
        <Spin size="large" />
      }
    </div>
  )
}


export default Login;
