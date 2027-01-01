import type {PortfolioProject} from "@/content/portfolio";
import {Shell,Title,Placeholder,styles} from "../archive";
export function ProjectDetail({p}:{p:PortfolioProject}){
 const sections=[["overview","项目概览"],["media","实机展示"],["systems","核心系统"],["case","技术决策"],["timeline","开发历程"],["status","当前进度"]];
 return <Shell><Title label={p.label} title={p.title} description={p.description}/><div className={styles.detail}><div className={styles.toc}>{sections.map(([id,name])=><a key={id} href={"#"+id}>{name}</a>)}</div>
 <section id="overview" className={styles.detailSection}><div className={styles.eyebrow}>01 / OVERVIEW</div><h2>项目概览</h2><p>{p.subtitle}。{p.description}</p><div className={styles.tagRow}>{p.tags.map(t=><span className={styles.tag} key={t}>{t}</span>)}</div><Placeholder>预留：我的具体职责、团队规模、开发周期与项目目标。</Placeholder></section>
 <section id="media" className={styles.detailSection}><div className={styles.eyebrow}>02 / GAMEPLAY MEDIA</div><h2>实机展示</h2>{p.media?<><img className={styles.mediaFull} src={p.media} alt="Stellar Front Aster Ring 实机截图"/><p className={styles.caption}>{p.mediaCaption}</p></>:<Placeholder>{p.mediaCaption}</Placeholder>}<Placeholder>预留：60–90 秒演示视频、更多游戏截图与场景说明。</Placeholder></section>
 <section id="systems" className={styles.detailSection}><div className={styles.eyebrow}>03 / CORE SYSTEMS</div><h2>核心系统</h2><div className={`${styles.grid} ${styles.two}`}>{p.systems.map(s=><article key={s.title} className={styles.card}><h3>{s.title}</h3><p>{s.text}</p></article>)}</div></section>
 <section id="case" className={styles.detailSection}><div className={styles.eyebrow}>04 / ENGINEERING CASE</div><h2>{p.caseTitle}</h2><h3>问题</h3><p>{p.question}</p><h3>决策</h3><p>{p.approach}</p><h3>当前证据</h3><p>{p.evidence}</p><Placeholder>预留：本人的完整讲述、架构图、关键代码和可复现测试结果。</Placeholder></section>
 <section id="timeline" className={styles.detailSection}><div className={styles.eyebrow}>05 / DEVELOPMENT LOG</div><h2>开发历程</h2><Placeholder>预留：按真实版本组织早期灰盒、迭代比较、技术变更与阶段里程碑。</Placeholder></section>
 <section id="status" className={styles.detailSection}><div className={styles.eyebrow}>06 / STATUS & ROADMAP</div><h2>当前进度与后续计划</h2><p className={styles.status}>{p.status}</p><p>{p.evidence}</p><Placeholder>预留：已实现功能清单、待办需求、未验证项、下一步。以实际项目记录为准。</Placeholder></section></div></Shell>
}
