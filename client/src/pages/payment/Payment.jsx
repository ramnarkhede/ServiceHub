import RazorpayButton from "../../components/payment/RazorpayButton";

export default function Payment() {
  return (
    <div className="max-w-xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Payment</h1>
      <RazorpayButton />
    </div>
  );
}