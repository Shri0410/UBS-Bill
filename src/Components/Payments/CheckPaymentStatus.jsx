import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

function CheckPaymentStatus() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const orderId = searchParams.get("orderId"); // Assuming URL has ?orderId=xyz

    if (orderId) {
      axios
        .get(`http://localhost:5000/order-status?orderId=${orderId}`)
        .then((res) => {
          const status = res.data.status;
          console.log("Payment status:", status);

          if (status === "COMPLETED") {
            navigate("/paymentsuccess");
          } else {
            navigate("/paymentfailed");
          }
        })
        .catch((err) => {
          console.error("Status check failed:", err);
          navigate("/payment-failed");
        });
    } else {
      navigate("/payment-failed"); // If orderId is missing
    }
  }, [navigate, searchParams]);

  return <div>Checking payment status...</div>;
}

export default CheckPaymentStatus;