import { MypageButton } from "../features/mypage/MypageButton";
import StorageIcon from "../assets/icons/storage_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react";
import CloseIcon from "../assets/icons/close_small_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg?react";
import { StorageItem } from "../features/mypage/StorageItem";
import { useEffect, useState } from "react";
import { apiClient } from "../services/axios";
import { useNavigate } from "react-router-dom";

interface Exp {
  "totalCapacity": number; // 전체 용량
  "remainingCapacity": number; // 잔여 욜량(totalCapacity % 1440)
  "completedDisks": number; // 디스크 개수(totalCapacity / 1440)

}

const myPageLinks: Array<"vocabulary" | "likes" | "history" | "saves"> = [
  "vocabulary",
  "likes",
  "history",
  "saves",
];

const MyPage = () => {

  const navigate = useNavigate();
  const [name, setName] = useState<string | null>(null);
  const [exp, setExp] = useState<Exp | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const handleNavigate = (targetPage: string) => {

    navigate(`/${targetPage}`);
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [meRes, scoreRes] = await Promise.all([
          apiClient.get("/api/biz/v1/me"),
          apiClient.get("/api/biz/v1/me/score"),
        ]);

        if (meRes.data.data) {
          setName(meRes.data.data.name);
        }
        if (scoreRes.data.data) {
          setExp(scoreRes.data.data);
        }
      } catch (error) {
        console.log("내 정보 조회 실패:", error);
      } finally {
        setIsLoading(false);
      };
    }
    fetchData();
  }, []);


  if (isLoading) {
    return (
      <div>
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "300px",
          gap: "24px"
        }}>
          <p style={{ fontSize: "1.2rem", color: "#888" }}>로딩 중입니다...</p>
          <div style={{
            display: "flex",
            gap: "12px",
            height: "32px",
            alignItems: "flex-end"
          }}>
            {[0, 1, 2].map(i => (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "var(--color-primary-500)",
                  animation: `bounce 1s infinite`,
                  animationDelay: `${i * 0.2}s`
                }}
              />
            ))}
            <style>
              {`
              @keyframes bounce {
                0%, 80%, 100% { transform: translateY(0); }
                40% { transform: translateY(-16px); }
              }
            `}
            </style>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: "60%",
        minWidth: "560px",
        maxWidth: "855px",
        padding: "50px 0",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "40px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <p>환영합니다</p>
        <h2>{name}님</h2>
      </div>
      <div
        style={{
          width: "100%",
          height: "475px",
          border: "1px solid var(--color-neutral-light-500)",
          borderRadius: "6px",
          background: "var(--color-neutral-light-500)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "150px",
            height: "30px",
            marginTop: "5px",
            marginLeft: "5px",
            background: "white",
            borderRadius: "6px 6px 0px 0px",
            justifyContent: "space-between",
            alignItems: "center",
            overflow: "hidden",
            padding: "0px 3px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "5px"
            }}
          >
            <StorageIcon width={"20px"} height={"20px"} />
            <p>내 저장소</p>
          </div>
          <CloseIcon width={"20px"} height={"20px"} />
        </div>
        <div
          style={{
            width: "100%",
            height: "440px",
            background: "white",
            borderRadius: "0px 0px 6px 6px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            overflowY: "auto",
          }}
        >
          <h3
            style={{
              marginTop: "20px",
              marginLeft: "20px"
            }}
          >내 학습 저장소</h3>
          <div
            style={{
              width: "98%",
              minWidth: "270px",
              display: "flex",
              gap: "9px",
              flexWrap: "wrap",
              margin: "0 auto"
            }}
          >
            {Array.from({ length: exp?.completedDisks ?? 0 }).map((_, idx) => (
              <StorageItem key={idx} isFull={true} />
            ))}
            <StorageItem isFull={false} storage={exp?.remainingCapacity} />
          </div>
        </div>
      </div>
      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gridTemplateRows: "repeat(2, 1fr)",
          gap: "16px",
        }}
      >
        {myPageLinks.map((type, index) => (
          <MypageButton
            key={index}
            type={type}
            onClick={() => handleNavigate(type)}
          />
        ))}
      </div>
    </div>
  );
};

export default MyPage;