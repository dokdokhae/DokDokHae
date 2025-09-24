import ImgLocation from "../assets/images/logo_error.png";
import { Button } from "../components/common/Button";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const navigate = useNavigate();
  const isAuthenticated: string | null = localStorage.getItem("accessToken");

  const navigateHome = () => {
    if (isAuthenticated === null) {
      navigate("/", { replace: true })
    } else {
      navigate("/recommend", { replace: true })
    };
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        <img src={ImgLocation} alt="Error image" style={{ width: "40%", maxWidth: "200px" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginLeft: "10px"
          }}
        >
          <h2 style={{ marginBottom: "15px" }}>Page Not Found</h2>
          <h5>주소를 다시 한 번 확인해 주세요</h5>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <Button backgroundColor={"var(--color-neutral-light-400)"} label="메인으로" onClick={navigateHome} />
      </div>
    </div>
  );
};

export default NotFoundPage;