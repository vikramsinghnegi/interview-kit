import React, { useState } from 'react';

export default function CheckoutPopup({ open, onClose, amount = 99 }) {
  // amount in rupees by default
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const startPayment = async () => {
    if (!email || !phone) {
      alert('Please enter email and phone');
      return;
    }
    setLoading(true);

    try {
      // 1) create order at server
      const res = await fetch('http://localhost:5000/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone, amount })
      });
      const data = await res.json();
      if (!data.success) throw new Error('Create order failed');

      const { order, orderDocId, key } = data;

      // 2) open Razorpay Checkout
      const options = {
        key: key, // razorpay key id from server
        amount: order.amount,
        currency: order.currency,
        name: 'Interview Kit',
        description: 'Purchase PDF',
        order_id: order.id,
        handler: async function (response) {
          // response.razorpay_payment_id, response.razorpay_order_id, response.razorpay_signature
          try {
            const verifyRes = await fetch('http://localhost:5000/api/payment/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderDocId
              })
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              alert('Payment successful. Drive link sent to your email.');
              onClose();
            } else {
              alert('Payment verification failed: ' + verifyData.message);
            }
          } catch (err) {
            console.error(err);
            alert('Server verification error');
          }
        },
        prefill: { name: '', email: email, contact: phone },
        theme: { color: '#3399cc' }
      };

      // open razorpay
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert('Payment initiation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={overlayStyle}>
      <div style={popupStyle}>
        <h3>Get Access — Pay ₹{amount}</h3>
        <label>
          Email
          <input value={email} onChange={e => setEmail(e.target.value)} />
        </label>
        <label>
          Phone
          <input value={phone} onChange={e => setPhone(e.target.value)} />
        </label>

        <div style={{ marginTop: 12 }}>
          <button onClick={startPayment} disabled={loading}>
            {loading ? 'Processing...' : 'Pay & Get Link'}
          </button>
          <button onClick={onClose} style={{ marginLeft: 8 }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// minimal inline styles (replace with your classes)
const overlayStyle = {
  position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
  background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
};
const popupStyle = { background: '#fff', padding: 20, borderRadius: 8, minWidth: 320 };
