import Link from "next/link";
import Image from "next/image";
export default function Logo(){return <Link href="/" aria-label="FinSalary home" className="fs-logo"><Image src="/finsalary-wordmark.webp" alt="FinSalary" width={1672} height={941} priority /></Link>;}