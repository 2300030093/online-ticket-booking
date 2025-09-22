import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function PaymentPage({ event, seats, setPaymentDone }) {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVV, setCardCVV] = useState("");
  const [upiId, setUpiId] = useState("");
  const [netBankUser, setNetBankUser] = useState("");
  const navigate = useNavigate();

  // Example: ₹200 per seat
  const seatPrice = 200;
  const totalAmount = seats.length * seatPrice;

  const validatePaymentDetails = () => {
    if (paymentMethod === "card") {
      if (!cardNumber || !cardExpiry || !cardCVV) {
        alert("Please enter complete card details.");
        return false;
      }
      // Additional validation like card number length, expiry format, CVV digits can be added here
      return true;
    } else if (paymentMethod === "upi") {
      if (!upiId) {
        alert("Please enter your UPI ID.");
        return false;
      }
      return true;
    } else if (paymentMethod === "netbanking") {
      if (!netBankUser) {
        alert("Please enter your net banking username.");
        return false;
      }
      return true;
    }
    return false;
  };

  const handlePayment = () => {
    if (!validatePaymentDetails()) return;

    // Mock payment process success
    alert(`Payment of ₹${totalAmount} successful via ${paymentMethod}!`);
    setPaymentDone(true);
    navigate("/ticket"); // Redirect to ticket page
  };

  return (
    <div className="payment-page">
      <h2>Payment</h2>
      <p>
        <strong>Event:</strong> {event?.name}
      </p>
      <p>
        <strong>Selected Seats:</strong> {seats.join(", ")}
      </p>
      <p>
        <strong>Total Amount:</strong> ₹{totalAmount}
      </p>

      <div className="payment-methods">
        <label>
          <input
            type="radio"
            value="card"
            checked={paymentMethod === "card"}
            onChange={() => setPaymentMethod("card")}
          />
          Credit/Debit Card
        </label>
        <label>
          <input
            type="radio"
            value="upi"
            checked={paymentMethod === "upi"}
            onChange={() => setPaymentMethod("upi")}
          />
          UPI
        </label>
        <label>
          <input
            type="radio"
            value="netbanking"
            checked={paymentMethod === "netbanking"}
            onChange={() => setPaymentMethod("netbanking")}
          />
          Net Banking
        </label>
      </div>

      {paymentMethod === "card" && (
        <div className="card-details">
          <input
            type="text"
            placeholder="Card Number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
          <input
            type="text"
            placeholder="Expiry Date (MM/YY)"
            value={cardExpiry}
            onChange={(e) => setCardExpiry(e.target.value)}
          />
          <input
            type="password"
            placeholder="CVV"
            value={cardCVV}
            onChange={(e) => setCardCVV(e.target.value)}
          />
        </div>
      )}

      {paymentMethod === "upi" && (
        <div className="upi-details">
          <input
            type="text"
            placeholder="UPI ID (e.g., yourname@bank)"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
          />
        </div>
      )}

      {paymentMethod === "netbanking" && (
        <div className="netbanking-details">
          <input
            type="text"
            placeholder="Net Banking Username"
            value={netBankUser}
            onChange={(e) => setNetBankUser(e.target.value)}
          />
        </div>
      )}

      <button onClick={handlePayment}>Pay ₹{totalAmount}</button>
    </div>
  );
}

export default PaymentPage;
