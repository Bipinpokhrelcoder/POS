
// AUTO-GENERATED: Frontend-only mock adapter replacing backend calls.
// Keeps the same endpoints used in src/https/index.js, but stores data in localStorage.
const defaultHeader = { "Content-Type": "application/json", Accept: "application/json" };

function readLS(key, def){ try{ const v = JSON.parse(localStorage.getItem(key)); return v==null?def:v } catch { return def } }
function writeLS(key, val){ localStorage.setItem(key, JSON.stringify(val)) }
const KEY = {
  user: "mock.user.current",
  users: "mock.user.list",
  tables: "mock.tables",
  orders: "mock.orders"
};
if(!readLS(KEY.users, null)){
  writeLS(KEY.users, [
    { id:"u-1", name:"Admin", email:"admin@example.com", phone:"9800000000", role:"admin", password:"admin123" },
    { id:"u-2", name:"Cashier", email:"cashier@example.com", phone:"9800000001", role:"cashier", password:"cashier123" },
  ]);
}
if(!readLS(KEY.tables, null)){ writeLS(KEY.tables, [ {id:"T1", name:"Table 1", status:"available"}, {id:"T2", name:"Table 2", status:"available"} ]); }
if(!readLS(KEY.orders, null)){ writeLS(KEY.orders, []); }

function ok(data){ return Promise.resolve({ data }) }
function err(message, status=400){ const e = new Error(message); e.response = { status, data:{message} }; return Promise.reject(e) }

export const axiosWrapper = {
  defaults: { baseURL: "", withCredentials: false, headers: { ...defaultHeader } },
  get: (url) => {
    if(url==="/api/user"){
      const u = readLS(KEY.user, null);
      return u ? ok({ user: u }) : err("Not authenticated", 401);
    }
    if(url==="/api/table"){ return ok(readLS(KEY.tables, [])); }
    if(url==="/api/order"){ return ok(readLS(KEY.orders, [])); }
    return ok({ message: "GET " + url + " (mock no-op)" });
  },
  post: (url, payload={}) => {
    if(url==="/api/user/login"){
      const users = readLS(KEY.users, []);
      const u = users.find(x=>x.email===payload.email && x.password===payload.password);
      if(!u) return err("Invalid credentials", 401);
      const { password, ...safe } = u;
      writeLS(KEY.user, safe);
      return ok({ message:"Logged in", user: safe });
    }
    if(url==="/api/user/register"){
      const users = readLS(KEY.users, []);
      if(users.some(x=>x.email===payload.email)) return err("Email already exists", 409);
      const nu = { id: "u-"+(users.length+1), ...payload };
      users.push(nu); writeLS(KEY.users, users);
      const { password, ...safe } = nu; writeLS(KEY.user, safe);
      return ok({ message:"Registered", user: safe });
    }
    if(url==="/api/user/logout"){ localStorage.removeItem(KEY.user); return ok({ message:"Logged out" }); }
    if(url==="/api/table/"){
      const list = readLS(KEY.tables, []);
      const t = { id: payload.id || ("T"+(list.length+1)), name: payload.name||("Table "+(list.length+1)), status: payload.status||"available" };
      list.push(t); writeLS(KEY.tables, list); return ok({ message:"Table added", table: t });
    }
    if(url==="/api/payment/create-order"){
      // Razorpay-style response, but we'll use an eSewa shim in the UI
      const amt = Number(payload.amount||0);
      const order = { id: "order_"+Math.random().toString(36).slice(2,10), amount: Math.round(amt*100), currency: "NPR" };
      return ok({ order })
    }
    if(url==="/api/payment//verify-payment" || url==="/api/payment/verify-payment"){
      return ok({ message:"Payment verified (mock)" });
    }
    if(url==="/api/order/"){
      const list = readLS(KEY.orders, []);
      const ord = { id: "ORD-"+Math.random().toString(36).slice(2,8).toUpperCase(), ...payload, createdAt: new Date().toISOString() }
      list.unshift(ord); writeLS(KEY.orders, list);
      return ok({ message:"Order placed", order: ord });
    }
    return ok({ message: "POST " + url + " (mock no-op)", payload });
  },
  put: (url, payload={}) => {
    // const m = url.match(/\\/api\\/table\\/(.+)$/);
    const m = url.match(/\/api\/table\/(.+)$/);

    if(m){
      const id=m[1]; const list=readLS(KEY.tables, []);
      const i=list.findIndex(t=>t.id==id); if(i>=0){ list[i] = { ...list[i], ...payload }; writeLS(KEY.tables, list); return ok({ message:"Table updated", table:list[i] }) }
      return err("Table not found", 404)
    }
    // const m2 = url.match(/\\/api\\/order\\/(.+)$/);
    const m2 = url.match(/\/api\/table\/(.+)$/);

    if(m2){
      const id=m2[1]; const list=readLS(KEY.orders, []);
      const i=list.findIndex(o=>o.id==id); if(i>=0){ list[i] = { ...list[i], ...payload }; writeLS(KEY.orders, list); return ok({ message:"Order updated", order:list[i] }) }
      return err("Order not found", 404)
    }
    return ok({ message: "PUT " + url + " (mock no-op)", payload });
  }
};
