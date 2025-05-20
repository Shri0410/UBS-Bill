import "./UBSBill.css";
import Cart from "../assets/cart1.png";

const UBSBill = () => {
  return (
    <div className="ubsbill-wrapper" style={{alignItems:"center",
      justifyContent : "center"
    }}>
      <img  style={{
        
          width : "15rem",
          height : "15rem"
        }}
     
      alt="cart" src={Cart}></img>

      <h3
        style={{
          // padding: "15rem 15rem 15rem 15rem",
          // justifyContent : "center",
          // alignItems: "center"
        }}
      >
        Page Under Development
      </h3>
    </div>
  );
};

export default UBSBill;
