export const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const initializePayment = async (options: {
  amount: number;
  email: string;
  contact: string;
  onSuccess: (response: any) => void;
  onFailure: (error: any) => void;
}) => {
  const res = await loadRazorpay();

  if (!res) {
    alert('Razorpay SDK failed to load. Are you online?');
    return;
  }

  const razorpayOptions = {
    key: import.meta.env.VITE_RAZORPAY_KEY_ID,
    amount: options.amount * 100, // Amount in paise
    currency: 'INR',
    name: 'Sadhan',
    description: 'Booking Payment',
    image: '/logo.png', // Placeholder
    handler: options.onSuccess,
    prefill: {
      email: options.email,
      contact: options.contact,
    },
    theme: {
      color: '#2563eb',
    },
  };

  const rzp = new (window as any).Razorpay(razorpayOptions);
  rzp.on('payment.failed', options.onFailure);
  rzp.open();
};
