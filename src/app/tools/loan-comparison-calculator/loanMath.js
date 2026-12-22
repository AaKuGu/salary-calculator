export const EXAMPLES = {
  car: { amount: "20000", months: "60", rateA: "6", rateB: "12" },
  phone: { amount: "1000", months: "12", rateA: "6", rateB: "12" }
};
export const EMPTY = {amount:"", months:"", rateA:"", rateB:""};
export function loanPayment(principal, months, annualRate) {
  if(!Number.isFinite(principal)||principal<=0||principal>100000000||!Number.isInteger(months)||months<1||months>600||!Number.isFinite(annualRate)||annualRate<0||annualRate>100) throw new RangeError("Invalid fixed-rate loan input");
  const rate = annualRate / 1200;
  const monthly = rate === 0 ? principal / months : principal * rate / (-Math.expm1(-months * Math.log1p(rate)));
  const total = monthly * months;
  return { monthly, total, interest: Math.max(0,total-principal) };
}
export function compareLoans(fields) {
  const errors = {};
  const n = {};
  for(const key of ["amount","months","rateA","rateB"]){
    const raw = String(fields[key] ?? "").trim();
    n[key] = raw === "" ? NaN : Number(raw);
  }
  if(!Number.isFinite(n.amount)||n.amount<=0||n.amount>100000000) errors.amount="Enter an amount greater than $0 and up to $100,000,000.";
  if(!Number.isInteger(n.months)||n.months<1||n.months>600) errors.months="Enter a whole number from 1 to 600 months.";
  for(const key of ["rateA","rateB"]) if(!Number.isFinite(n[key])||n[key]<0||n[key]>100) errors[key]="Enter an annual interest rate from 0% to 100%.";
  if(Object.keys(errors).length)return {errors,result:null};
  const a = loanPayment(n.amount,n.months,n.rateA), b = loanPayment(n.amount,n.months,n.rateB);
  const difference = Math.abs(a.total-b.total), monthlyDifference=Math.abs(a.monthly-b.monthly);
  const cheaper = difference < 0.005 ? null : a.total < b.total ? "A" : "B";
  return {errors:{},result:{a,b,difference,monthlyDifference,cheaper,principal:n.amount,months:n.months}};
}