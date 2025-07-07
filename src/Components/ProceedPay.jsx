import axios from "axios";
import { useNavigate } from "react-router-dom";

function ProceedPay() {
  const navigate = useNavigate();
  const amt = 19999;
  const amount = amt * 100;
  // const [amount, setAmount] = useState(100);
  const backendUrl = "http://localhost:8080";

  const handlePayment = async () => {
    try {
      const response = await axios.post(`${backendUrl}/create-order`, {
        amount,
      });
      if (response.data.checkoutUrl) {
        window.location.href = response.data.checkoutUrl;
        navigate(response.data.checkoutUrl);
        console.log("hgshfgsj");
      }
      console.log(response.data.checkoutUrl);
      console.log(response.data);
    } catch (error) {
      console.error("Payment error:", error);
    }
  };

  return (
    <div className="billing-form-page">
      <div className="">
        <h2 className="billing-form-heading">Make a Payment</h2>
        <span
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600"
          style={{ fontSize: "1rem" }}
        >
          Rs
        </span>
        <input
          type="number"
          className="border rounded p-2 mb-4 w-full"
          value={amt}
          readOnly
          style={{
            padding: "0 14px 16px ",
            margin : "0 14px 16px 14px",
            fontSize: "1rem",
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            backgroundColor: "#fff",
            color: "#333",
            width : "5rem",
            outline: "none",
          }}
          // onChange={(e) => setAmount(Number(e.target.value))}
          min="1"
        />
        <button onClick={handlePayment} className="pricing-button">
          Pay Now
        </button>
      </div>
    </div>
  );
}

export default ProceedPay;
