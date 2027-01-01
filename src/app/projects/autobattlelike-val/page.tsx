import { portfolio } from "@/content/portfolio";
import { ProjectDetail } from "../project-detail";
export const metadata={title:"AutoBattlelike_Val | Jayaram Chou"};
export default function Page(){return <ProjectDetail p={portfolio.projects[1]}/>}
