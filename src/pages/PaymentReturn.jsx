
import React, { useEffect } from "react";
import { enqueueSnackbar } from "notistack";
import { useNavigate } from "react-router-dom";
const PaymentReturn = () => {
  const nav = useNavigate();
  useEffect(()=>{
    const qs = new URLSearchParams(window.location.search);
    const status = qs.get("status");
    const pid = qs.get("pid");
    if(status==="success"){
      enqueueSnackbar("Payment success for "+pid, { variant:"success" });
    }else{
      enqueueSnackbar("Payment failed/cancelled for "+(pid||""), { variant:"error" });
    }
    const t = setTimeout(()=>nav("/"), 1200);
    return ()=>clearTimeout(t);
  },[]);
  return (<div className="min-h-screen flex items-center justify-center text-white">
    <div className="p-6 rounded-xl bg-[#0f172a] border border-white/10">
      <h2 className="text-2xl font-semibold mb-2">Payment {new URLSearchParams(window.location.search).get("status")}</h2>
      <p className="text-sm opacity-80">PID: {new URLSearchParams(window.location.search).get("pid")}</p>
    </div>
  </div>)
}
export default PaymentReturn;
