"use client";
import {useState} from "react";
import {EXAMPLES,EMPTY,compareLoans} from "./loanMath";
import styles from "./loan.module.css";
const usd = (value)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(value);
const configs = {
  amount:{label:"Amount financed ($)",hint:"Purchase price minus down payment, plus financed fees if included equally in both offers.",min:0.01,max:100000000,step:"0.01"},
  months:{label:"Repayment term (months)",hint:"Check the number of monthly payments in both quotes. Five years = 60 months.",min:1,max:600,step:"1"},
  rateA:{label:"Offer A annual interest rate (%)",hint:"From the first lender's quote. Use the annual interest rate, not APR including fees.",min:0,max:100,step:"any"},
  rateB:{label:"Offer B annual interest rate (%)",hint:"From the second lender's quote; compare the same type of fixed annual rate.",min:0,max:100,step:"any"}
};
function Field({name,value,onChange,error}){
  const cfg=configs[name];return <div className={styles.field}><label htmlFor={"loan-"+name}>{cfg.label}</label><input id={"loan-"+name} type="number" inputMode={name==="months"?"numeric":"decimal"} min={cfg.min} max={cfg.max} step={cfg.step} value={value} onChange={e=>onChange(name,e.target.value)} aria-describedby={"loan-"+name+"-hint"+(error?" loan-"+name+"-error":"")} aria-invalid={!!error}/><small id={"loan-"+name+"-hint"}>{cfg.hint}</small>{error&&<p className={styles.error} id={"loan-"+name+"-error"}>{error}</p>}</div>;
}
export default function LoanCalculator({primaryExample=EXAMPLES.car}={}){
  const [fields,setFields]=useState({...primaryExample});
  const [example,setExample]=useState("car");
  const [reset,setReset]=useState(false);
  const {errors,result}=compareLoans(fields);
  function choose(which){setFields({...((which==="car")?primaryExample:EXAMPLES[which])});setExample(which);setReset(false)}
  function edit(name,value){setFields(previous=>({...previous,[name]:value}));setExample(null);setReset(false)}
  function clear(){setFields({...EMPTY});setExample(null);setReset(true)}
  return <section id="loan-calculator" className={styles.calculator} aria-labelledby="loan-calculator-heading">
    <div className={styles.calculatorHeader}><div><div className="fs-kicker">CALCULATE IT</div><h2 id="loan-calculator-heading">Compare your two loan offers</h2><p>Change these numbers and see the results update instantly.</p></div><span className={styles.badge}>Free · No sign-up</span></div>
    <div className={styles.exampleButtons}><button type="button" aria-pressed={example==="car"} onClick={()=>choose("car")}>Try this car example</button><button type="button" aria-pressed={example==="phone"} onClick={()=>choose("phone")}>Try the phone example</button><button type="button" className={styles.reset} onClick={clear}>Reset inputs</button></div>
    <div className={styles.inputGrid}>{["amount","months","rateA","rateB"].map(name=><Field key={name} name={name} value={fields[name]} onChange={edit} error={reset?null:errors[name]}/>)}</div>
    <p className={styles.assumption}>Assumes the same financed amount and term, fixed annual interest rates, equal monthly payments, and no additional fees or early payments. Amount financed may include fees only if the amount is the same for both offers.</p>
    <div aria-live="polite" aria-atomic="true">
    {result ? <div className={styles.output}>
      <div className={styles.savings}><div><span>{result.cheaper ? "LOWER INTEREST COST" : "COMPARISON RESULT"}</span><strong>{result.cheaper? "Offer "+result.cheaper+" costs "+usd(result.difference)+" less":"Both offers cost the same"}</strong><p>{result.cheaper?usd(result.monthlyDifference)+" less per month over "+result.months+" months.":"Both offers have the same estimated total repayment."}</p></div><span className={styles.check} aria-hidden="true">✓</span></div>
      <div className={styles.tableWrap}><table className={styles.results}><caption className="sr-only">Estimated loan comparison</caption><thead><tr><th scope="col">Estimated cost</th><th scope="col">Offer A</th><th scope="col">Offer B</th></tr></thead><tbody>
      <tr><th scope="row">Monthly payment</th><td>{usd(result.a.monthly)}</td><td>{usd(result.b.monthly)}</td></tr>
      <tr><th scope="row">Total interest</th><td>{usd(result.a.interest)}</td><td>{usd(result.b.interest)}</td></tr>
      <tr><th scope="row">Total repayment</th><td>{usd(result.a.total)}</td><td>{usd(result.b.total)}</td></tr></tbody></table></div>
      <div className={styles.costBars}><div><span>Offer A</span><div><i style={{width:(result.a.total/Math.max(result.a.total,result.b.total)*100)+"%"}}/></div><strong>{usd(result.a.total)}</strong></div><div><span>Offer B</span><div><i style={{width:(result.b.total/Math.max(result.a.total,result.b.total)*100)+"%"}}/></div><strong>{usd(result.b.total)}</strong></div></div>
      <p className={styles.note}>Estimates are calculated before rounding. Actual lender payments and the final installment may differ. Results are educational, not a loan recommendation or approval prediction.</p>
    </div>:<div className={styles.empty}>Enter valid values in all four fields to compare the two offers, or use an example to get started.</div>}
    </div>
  </section>;
}