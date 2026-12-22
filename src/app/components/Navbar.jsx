"use client";
import {useState} from "react";
import Link from "next/link";
import Logo from "./Logo";
const links=[["/blogs","Learn"],["/tools","Tools & Calculators"],["/about","About"]];
export default function Navbar(){const [open,setOpen]=useState(false);return <header className="fs-header"><nav className="fs-nav fs-wrap" aria-label="Main navigation"><Logo/><button className="fs-menu" type="button" aria-expanded={open} aria-controls="fs-navlinks" onClick={()=>setOpen(!open)}>{open?"Close":"Menu"}</button><div id="fs-navlinks" className={"fs-navlinks"+(open?" fs-open":"")}>{links.map(([url,label])=><Link key={url} href={url} onClick={()=>setOpen(false)}>{label}</Link>)}<a className="fs-button fs-small" href="https://www.youtube.com/@FinSalary" target="_blank" rel="noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a></div></nav></header>;}