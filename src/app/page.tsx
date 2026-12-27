import { portfolio, type PortfolioProject } from "@/content/portfolio";
import styles from "./portfolio.module.css";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="16" height="16" aria-hidden="true">
      {diagonal ? (
        <path d="M6 18 18 6M7 6h11v11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M4 12h15m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 40 40" width="35" height="35" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="10" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="20" cy="20" rx="18" ry="6" transform="rotate(-38 20 20)" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="30.3" cy="10.8" r="2.5" fill="currentColor" />
    </svg>
  );
}

function HeroArt() {
  return (
    <div className={styles.heroArt} aria-hidden="true">
      <svg className={styles.orbitalArt} viewBox="0 0 660 560" fill="none" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="planet" cx="0" cy="0" r="1" gradientTransform="translate(263 180) rotate(52) scale(320)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D2B29A" />
            <stop offset=".37" stopColor="#735B50" />
            <stop offset=".75" stopColor="#20252A" />
            <stop offset="1" stopColor="#0B0F12" />
          </radialGradient>
          <radialGradient id="planetLight" cx="0" cy="0" r="1" gradientTransform="translate(260 176) rotate(50) scale(244)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFBA83" stopOpacity=".22" />
            <stop offset="1" stopColor="#FF9D60" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="orbit" x1="78" y1="130" x2="585" y2="421" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F4AC76" stopOpacity=".05" />
            <stop offset=".49" stopColor="#F4AC76" stopOpacity=".85" />
            <stop offset="1" stopColor="#7EA9AE" stopOpacity=".15" />
          </linearGradient>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" stroke="#84999A" strokeOpacity=".08" />
          </pattern>
          <clipPath id="planetClip"><circle cx="347" cy="281" r="144" /></clipPath>
        </defs>
        <rect x="15" y="15" width="630" height="530" rx="4" fill="url(#grid)" opacity=".7" />
        <circle cx="347" cy="281" r="215" stroke="#74878A" strokeOpacity=".16" strokeDasharray="3 10" />
        <circle cx="347" cy="281" r="178" stroke="#81908E" strokeOpacity=".16" />
        <circle cx="347" cy="281" r="246" stroke="#A7B4B3" strokeOpacity=".08" />
        <path d="M347 28V67M347 494V533M94 281H132M563 281H617" stroke="#7F999A" strokeOpacity=".45" />
        <ellipse cx="347" cy="281" rx="274" ry="73" transform="rotate(-31 347 281)" stroke="url(#orbit)" strokeWidth="1.4" />
        <circle cx="347" cy="281" r="144" fill="url(#planet)" />
        <circle cx="347" cy="281" r="144" fill="url(#planetLight)" />
        <g clipPath="url(#planetClip)" opacity=".48">
          <path d="M175 167C245 214 318 216 420 164M171 200C242 259 333 240 456 196M170 240C238 305 374 288 495 245M184 287C256 342 377 333 502 281M204 336C286 382 398 365 505 320M232 384C300 410 422 395 470 371" stroke="#E4C2A0" strokeOpacity=".42" strokeWidth="1.2" />
          <path d="M195 193C253 160 331 178 347 220C363 263 396 272 452 245L482 182L439 131L316 116L202 145Z" fill="#C7A289" fillOpacity=".17" />
          <path d="M271 407C297 363 367 352 410 382L450 418H271Z" fill="#AAB9B2" fillOpacity=".14" />
        </g>
        <circle cx="347" cy="281" r="144" stroke="#E5B68F" strokeOpacity=".35" />
        <path d="M239 185a144 144 0 0 1 172-34" stroke="#FFE1C5" strokeOpacity=".76" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M112 424C175 416 269 379 365 319C465 258 535 192 577 137" stroke="url(#orbit)" strokeWidth="1.8" />
        <circle cx="172" cy="395" r="5" fill="#F0B589" />
        <circle cx="172" cy="395" r="10" stroke="#F0B589" strokeOpacity=".36" />
        <circle cx="524" cy="200" r="4" fill="#8FBEBD" />
        <circle cx="524" cy="200" r="9" stroke="#8FBEBD" strokeOpacity=".3" />
        <circle cx="451" cy="84" r="4" fill="#C8D6CF" fillOpacity=".9" />
        <circle cx="103" cy="107" r="1.5" fill="#CFDAD4" />
        <circle cx="578" cy="94" r="1.7" fill="#CFDAD4" />
        <circle cx="91" cy="321" r="1.5" fill="#CFDAD4" />
        <circle cx="605" cy="418" r="1.3" fill="#CFDAD4" />
        <circle cx="244" cy="70" r="1.1" fill="#CFDAD4" fillOpacity=".6" />
        <circle cx="540" cy="483" r="1.6" fill="#CFDAD4" fillOpacity=".6" />
        <path d="M172 395H99L69 421H32" stroke="#E3A977" strokeOpacity=".65" />
        <path d="M524 200H580L612 174H631" stroke="#92B9BA" strokeOpacity=".55" />
        <path d="M451 84 484 45H564" stroke="#B6C4BD" strokeOpacity=".35" />
        <path d="M27 41v-14h14M619 27h14v14M27 519v14h14M619 533h14v-14" stroke="#A5B4B0" strokeOpacity=".6" />
        <g fontSize="10" fontFamily="monospace" letterSpacing="1.3" fill="#C2C7BD">
          <text x="34" y="65">FIG 01 / ORBITAL STUDY</text>
          <text x="35" y="442" fill="#F0B589">INPUT</text>
          <text x="580" y="160" fill="#9CBFBD">SYSTEM</text>
          <text x="489" y="39">FEEDBACK</text>
          <text x="476" y="521" fill="#788D8E">ARCHIVE · 2028</text>
        </g>
      </svg>
      <div className={styles.artCaption}><span>ORB / 01</span><span>NOT A RENDER. A SYSTEM MAP.</span></div>
    </div>
  );
}

function ProjectArt({ kind }: { kind: PortfolioProject["art"] }) {
  if (kind === "stellar") return (
    <svg className={styles.projectSvg} viewBox="0 0 520 300" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="stellarPlanet" x1="122" y1="26" x2="376" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A4CED1" /><stop offset=".35" stopColor="#376D7C" /><stop offset="1" stopColor="#0B1820" />
        </linearGradient>
        <pattern id="stellarGrid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" stroke="#B9CFD0" strokeOpacity=".07"/></pattern>
      </defs>
      <rect width="520" height="300" fill="url(#stellarGrid)" />
      <circle cx="257" cy="302" r="202" fill="url(#stellarPlanet)" />
      <circle cx="257" cy="302" r="202" stroke="#A8D5D8" strokeWidth="1.8" strokeOpacity=".8" />
      <path d="M60 258C130 217 182 222 251 244S401 261 454 215" stroke="#C9E2DF" strokeOpacity=".26" strokeWidth="3" />
      <path d="M78 290C146 261 168 261 246 284S396 299 437 260" stroke="#C9E2DF" strokeOpacity=".2" strokeWidth="5" />
      <g transform="translate(260 119) rotate(-13)">
        <ellipse rx="134" ry="43" stroke="#D6E3DD" strokeOpacity=".9" strokeWidth="1.6" />
        <ellipse rx="103" ry="29" stroke="#B8D1CE" strokeOpacity=".46" />
        <path d="M-134 0H134M0-43V43M-99-28 99 28M-99 28 99-28" stroke="#B6D0CB" strokeOpacity=".55" />
        <rect x="-20" y="-15" width="40" height="30" rx="3" fill="#D2E1D7" fillOpacity=".23" stroke="#D2E1D7" />
        <path d="M-88-5h-34v10h34M88-5h34v10H88M-5-29V-40h10v11M-5 29v11h10V29" stroke="#E8C39F" strokeWidth="2" />
      </g>
      <path d="M258 163 257 222" stroke="#F5B481" strokeDasharray="4 5" strokeWidth="1.3"/>
      <circle cx="257" cy="221" r="3.5" fill="#F5B481" />
      <path d="M369 94 412 69H491M132 145 82 162H28" stroke="#B6D0CB" strokeOpacity=".6" />
      <g fill="#B6D0CB" fontSize="10" fontFamily="monospace" letterSpacing="1"><text x="414" y="58">ORBITAL HUB</text><text x="25" y="178">TRANSIT</text><text x="289" y="235" fill="#F5B481">SURFACE LINK</text></g>
    </svg>
  );
  if (kind === "tactics") return (
    <svg className={styles.projectSvg} viewBox="0 0 520 300" fill="none" aria-hidden="true">
      <defs><pattern id="tacGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#C2CFD1" strokeOpacity=".09" /></pattern></defs>
      <rect width="520" height="300" fill="url(#tacGrid)" />
      <g stroke="#8C9A91" strokeOpacity=".55" strokeWidth="2" fill="#19231E">
        <path d="M59 52H198V86H114V148H59Z"/><path d="M306 48H464V132H417V99H353V135H306Z"/>
        <path d="M62 198H171V252H62Z"/><path d="M237 180H310V245H237Z"/><path d="M393 187H464V252H354V218H393Z"/>
      </g>
      <path d="M105 172 211 114 264 148 352 158" stroke="#D9AD6C" strokeDasharray="5 6" strokeWidth="1.6" />
      <path d="M108 172 244 114 403 157M211 114 245 212" stroke="#9CBDB3" strokeOpacity=".55" strokeDasharray="4 7"/>
      <circle cx="352" cy="158" r="49" stroke="#D9AD6C" strokeOpacity=".5" /><circle cx="352" cy="158" r="33" stroke="#D9AD6C" strokeOpacity=".3" /><circle cx="352" cy="158" r="20" fill="#D9AD6C" fillOpacity=".09" stroke="#D9AD6C" strokeOpacity=".45" />
      {[[105,172],[211,114],[264,148],[245,212],[352,158]].map(([x,y],i)=>(<g key={i}><circle cx={x} cy={y} r="10" fill="#101816" stroke={i===4?"#D9AD6C":"#9EB8AC"} strokeWidth="1.7"/><text x={x} y={y+3.5} textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#E3E9D6">{i+1}</text></g>))}
      <g fill="#B8C7B4" fontSize="10" fontFamily="monospace" letterSpacing="1"><text x="30" y="27">UTILITY FIELD / 05 AGENTS</text><text x="380" y="278">DECISION MAP</text><text x="355" y="109" fill="#D9AD6C">SCORE</text></g>
    </svg>
  );
  return (
    <svg className={styles.projectSvg} viewBox="0 0 520 300" fill="none" aria-hidden="true">
      <defs><pattern id="actionGrid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" stroke="#D9C4B5" strokeOpacity=".075"/></pattern></defs>
      <rect width="520" height="300" fill="url(#actionGrid)" />
      <circle cx="260" cy="150" r="113" stroke="#A18A9B" strokeOpacity=".25" strokeDasharray="3 8" /><circle cx="260" cy="150" r="80" stroke="#D0B7CF" strokeOpacity=".2"/>
      <g stroke="#BCABC5" strokeOpacity=".8" strokeWidth="1.5"><path d="M184 150H130L98 85M336 150H391L422 85M260 116V62M260 184V234M130 150H91M391 150H430" /></g>
      <rect x="181" y="116" width="158" height="68" rx="8" fill="#3F3445" stroke="#E1BFD3" />
      <rect x="192" y="127" width="136" height="46" rx="5" stroke="#EDC2CA" strokeOpacity=".35" />
      <g fill="#1D1823" stroke="#A38AAA"><rect x="57" y="58" width="105" height="38" rx="4"/><rect x="358" y="58" width="105" height="38" rx="4"/><rect x="46" y="130" width="92" height="38" rx="4"/><rect x="382" y="130" width="92" height="38" rx="4"/><rect x="207" y="29" width="105" height="35" rx="4"/><rect x="207" y="234" width="105" height="35" rx="4"/></g>
      <g textAnchor="middle" fontSize="10" fontFamily="monospace" letterSpacing=".7" fill="#DEC9DA"><text x="109" y="81">INPUT</text><text x="411" y="81">INTERACT</text><text x="92" y="153">STATE</text><text x="428" y="153">EVENTS</text><text x="260" y="51">ACTION DATA</text><text x="260" y="256">FEEDBACK</text><text x="260" y="150" fontSize="13" fontWeight="bold" fill="#F1CFDB">ACTION SYSTEM</text><text x="260" y="163" fontSize="8" fill="#C8A9D2">CUSTOM / C++</text></g>
      <g fill="#F5C9D8"><circle cx="181" cy="150" r="3"/><circle cx="339" cy="150" r="3"/><circle cx="260" cy="116" r="3"/><circle cx="260" cy="184" r="3"/></g>
    </svg>
  );
}

function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className={styles.project} id={project.id}>
      <div className={styles.projectImage} data-art={project.art}>
        <div className={styles.artTop}><span>PROJECT / {project.number}</span><span>SCHEMATIC</span></div>
        <ProjectArt kind={project.art} />
        <div className={styles.artBottom}><span>JAYARAM FIELD NOTES</span><span>ILLUSTRATION · 非实机画面</span></div>
      </div>
      <div className={styles.projectBody}>
        <div className={styles.projectEyebrow}><span>{project.category}</span><span className={styles.status}><i />{project.status}</span></div>
        <h3>{project.name}</h3>
        <p className={styles.subtitle}>{project.subtitle}</p>
        <dl className={styles.projectMeta}>
          <div><dt>ROLE</dt><dd>{project.role}</dd></div>
          <div><dt>ENGINE</dt><dd>{project.engine}</dd></div>
          <div><dt>TEAM / PERIOD</dt><dd>待补充确认</dd></div>
        </dl>
        <p className={styles.projectDescription}>{project.description}</p>
        <ul className={styles.tags} aria-label="技术方向">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className={styles.case} aria-label="技术案例">
          <div><span>01 / 问题</span><p>{project.problem}</p></div>
          <div><span>02 / 决策</span><p>{project.decision}</p></div>
          <div><span>03 / 现状</span><p>{project.result}</p></div>
        </div>
        <div className={styles.evidence}>
          <p>{project.evidence}</p>
          {"github" in project ? <a href={project.github} target="_blank" rel="noreferrer">查看公开仓库 <Arrow diagonal /></a> : <span className={styles.muted}>实机视频待补</span>}
        </div>
      </div>
    </article>
  );
}

export default function Page() {
  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#main">跳到主要内容</a>
      <header className={styles.header}>
        <div className={styles.navWrap}>
          <a className={styles.brand} href="#top" aria-label="Jayaram 首页"><Mark /><span>JAYARAM<span>.</span><small>GAMEPLAY ARCHIVE</small></span></a>
          <nav aria-label="主要导航" className={styles.nav}>
            <a href="#work">作品 <span>01</span></a>
            <a href="#focus">技术 <span>02</span></a>
            <a href="#about">关于 <span>03</span></a>
          </nav>
          <a className={styles.navGit} href={portfolio.github} target="_blank" rel="noreferrer"><span>GITHUB</span><Arrow diagonal /></a>
        </div>
      </header>

      <main id="main">
        <section className={styles.hero} id="top">
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}><span className={styles.signal} /><span>PERSONAL PORTFOLIO</span> <span className={styles.divider} /> <span>EST. 2026</span></div>
            <h1>Building<br /><em>living</em><br className={styles.heroBreak}/> worlds<span>.</span></h1>
            <div className={styles.heroIdentity}><strong>Jayaram</strong><span>UE / C++ Gameplay Programmer</span><span className={styles.identityYear}>{portfolio.graduation}</span></div>
            <p>我希望写出的不只是能运行的代码，而是会对玩家的行为作出回应、能被持续扩展的游戏系统。</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#work">浏览项目 <Arrow /></a>
              <a className={styles.textButton} href="#about">了解我 <Arrow diagonal /></a>
            </div>
          </div>
          <HeroArt />
          <div className={styles.heroFooter}><span>ENGINEERING / PLAY / SYSTEMS</span><span><i /> RECRUITER MODE</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className={styles.work} id="work">
          <div className={styles.sectionHead}>
            <div><div className={styles.sectionEyebrow}>01 <span /> SELECTED WORK</div><h2>项目档案<span>.</span></h2></div>
            <p>三个项目，三种思考方式。<br />从如何设计系统，到如何把玩法变成可验证的原型。</p>
          </div>
          <div className={styles.projects}>{portfolio.projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        </section>

        <section className={styles.focus} id="focus">
          <div className={styles.sectionHead}>
            <div><div className={styles.sectionEyebrow}>02 <span /> ENGINEERING FOCUS</div><h2>我在意的技术<span>.</span></h2></div>
            <p>关注实现背后的边界、取舍与证据，<br />不断把复杂问题拆成可审查的模块。</p>
          </div>
          <div className={styles.focusGrid}>
            {portfolio.focus.map((f) => <article className={styles.focusCard} key={f.key}><div><span>{f.key} /</span><span>{f.name}</span></div><h3>{f.title}</h3><p>{f.body}</p></article>)}
          </div>
          <div className={styles.stack}><span>TOOLKIT /</span><span>UE5</span><span>C++</span><span>Blueprint</span><span>Git / GitHub</span><span>Python</span><span>Systems Thinking</span></div>
        </section>

        <section className={styles.about} id="about">
          <div className={styles.aboutMain}>
            <div className={styles.sectionEyebrow}>03 <span /> THE PERSON BEHIND THE SYSTEMS</div>
            <h2>Hey, I’m<br /><em>Jayaram.</em></h2>
            <p>2028 届，面向 UE / C++ 游戏客户端开发方向。我喜欢太空探索、沉浸式世界和有深度的玩法系统，也喜欢把复杂的设计变成可以实际验证的交互。</p>
            <p>这份作品集呈现我的阶段性实践与正在开发的原型。欢迎从公开代码开始了解我。</p>
            <div className={styles.contactLinks}><a className={styles.primaryButton} href={portfolio.github} target="_blank" rel="noreferrer">GitHub 主页 <Arrow diagonal /></a><span className={styles.cvNote}>正式简历 PDF、实机视频与公开邮件入口待补。</span></div>
          </div>
          <aside className={styles.playCard}>
            <div className={styles.playTop}><span><Mark /> PLAYABLE MODE</span><span>原型保留</span></div>
            <div className={styles.playArt} aria-hidden="true"><div /><i /><b /><span /></div>
            <div><h3>一颗属于我的小星球。</h3><p>未来可以在第一人称世界中发现项目档案。当前版本专注于快速、易读的普通网页；旧探索原型已经保留，尚未扩展或作为成品展示。</p></div>
            <div className={styles.playFooter}><span>PHASE 02 / PLANNED</span><span>↗</span></div>
          </aside>
        </section>
      </main>

      <footer className={styles.footer}>
        <div><Mark /><span>JAYARAM<span className={styles.accent}>.</span><small>PORTFOLIO / 2026</small></span></div>
        <p>Built around a simple idea: make the world respond.</p>
        <a href="#top">回到顶部 ↑</a>
      </footer>
    </div>
  );
}
