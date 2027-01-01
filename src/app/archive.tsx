import DeliveryDock from "./DeliveryDock";
import Link from "next/link";
import { portfolio } from "@/content/portfolio";
import styles from "./archive.module.css";
export { styles };
export function Shell({children}: {children: React.ReactNode}) {
  return <div className={styles.shell}><a className={styles.skip} href="#main">跳到内容</a><div className={styles.container}><header className={styles.header}><Link className={styles.brand} href="/"><span>✦</span>Jayaram Chou</Link><nav className={styles.nav} aria-label="主导航"><Link href="/#projects">作品</Link><Link href="/notes">学习与开发笔记</Link><Link href="/toolkit">Toolkit</Link><Link href="/about">关于我</Link><a href={portfolio.github}>GitHub ↗</a></nav></header><DeliveryDock/><main id="main">{children}</main><footer className={styles.foot}><span>JAYARAM CHOU / 周家鸿 · PERSONAL PORTFOLIO</span><span><Link className={styles.link} href="/about#contact">联系与简历 ↗</Link>　<a className={styles.link} href={portfolio.github}>GitHub ↗</a></span></footer></div></div>
}
export function Title({label,title,description}: {label:string;title:string;description:string}){return <div className={styles.titleBlock}><Link className={styles.link} href="/">← 返回首页</Link><div className={styles.eyebrow} style={{marginTop:30}}>{label}</div><h1>{title}</h1><p>{description}</p></div>}
export function Placeholder({children}: {children: React.ReactNode}){return <div className={styles.placeholder}>{children}</div>}
