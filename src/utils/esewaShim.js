
// AUTO-GENERATED: eSewa shim. When enabled, window.Razorpay(...).open() will post to eSewa.
export function installEsewaShim(){
  if (!import.meta.env.VITE_ESEWA_SHIM) return;
  window.Razorpay = function(opts){
    this.open = function(){
      try{
        const amtPaise = (opts?.amount) || 0;
        const amt = Math.round(Number(amtPaise)/100);
        const pid = (opts?.order_id) || ("ORD-"+Math.random().toString(36).slice(2,10).toUpperCase());
        const scd = import.meta.env.VITE_ESEWA_MERCHANT_CODE || "EPAYTEST";
        const env = import.meta.env.VITE_ESEWA_ENV || "uat";
        const action = env==="live" ? "https://esewa.com.np/epay/main" : "https://uat.esewa.com.np/epay/main";
        const base = window.location.origin;
        const su = base + "/payment-return?status=success&pid="+encodeURIComponent(pid);
        const fu = base + "/payment-return?status=failure&pid="+encodeURIComponent(pid);
        const tax = Math.round(amt*0.13), psc = Math.round(amt*0.10), tAmt = amt + tax + psc;
        const form = document.createElement("form");
        form.method="POST"; form.action=action;
        function fld(n,v){ const i=document.createElement("input"); i.type="hidden"; i.name=n; i.value=v; form.appendChild(i) }
        fld("amt", amt); fld("pdc", 0); fld("psc", psc); fld("txAmt", tax); fld("tAmt", tAmt);
        fld("pid", pid); fld("scd", scd); fld("su", su); fld("fu", fu);
        document.body.appendChild(form); form.submit();
      }catch(e){ console.error("eSewa shim error", e) }
    }
  }
  console.info("eSewa shim installed: Razorpay.open() will redirect to eSewa");
}
