import {portfolio} from "@/content/portfolio";
import {Shell,Title,Placeholder,styles} from "../archive";
export const metadata={title:"Toolkit | Jayaram Chou"};
export default function Page(){return <Shell><Title label="TOOLKIT" title="开发工具箱" description="精选可复用的个人开发成果，而不是直接公开私人资产库。"/><div className={styles.detail}>{portfolio.toolkit.map(t=><section className={styles.detailSection} key={t.title}><h2>{t.title}</h2><p>{t.description}</p><Placeholder>预留：工具名称、功能、使用示例、技术实现与公开许可说明。</Placeholder></section>)}</div></Shell>}
