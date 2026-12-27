import { portfolio } from "@/content/portfolio";
import { ProjectDetail } from "../project-detail";
export const metadata={title:"Stellar Front | Jayaram Chou"};
export default function Page(){return <ProjectDetail p={portfolio.projects[0]}/>}
