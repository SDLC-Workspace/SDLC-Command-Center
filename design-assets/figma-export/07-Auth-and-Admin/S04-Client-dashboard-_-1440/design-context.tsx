const assetPathPrefix = "../../assets";
const imgLucidePlus = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucideTriangle = `${assetPathPrefix}/2e45ab1da0b4b4a2.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgLucideHouse = `${assetPathPrefix}/1add0d9b7089c7e9.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideUser = `${assetPathPrefix}/63f0adaec6f83247.svg`;
const imgLucideArrow = `${assetPathPrefix}/be5a696d894ffe5a.svg`;

type DeadlineRowProps = {
  className?: string;
  date?: string;
  module?: string;
  title?: string;
};

function DeadlineRow({ className, date = "TBD", module = "TBD", title = "TBD" }: DeadlineRowProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/16,16px)] items-center p-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/card,12px)] w-[660px]"} data-node-id="34:1356" data-name="deadline-row">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[64px]" data-node-id="34:1357" data-name="deadline-date-block">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="34:1358">
          {date}
        </p>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px not-italic overflow-clip relative" data-node-id="34:1359" data-name="deadline-details">
        <p className="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="34:1360">
          {title}
        </p>
        <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="34:1361">
          {module}
        </p>
      </div>
    </div>
  );
}

function IconPlusM({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center justify-center relative size-[20px]"} data-node-id="14:203" data-name="icon-plus-m">
      <div className="relative shrink-0 size-[20px]" data-node-id="14:204" data-name="lucide-plus">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus} />
      </div>
    </div>
  );
}

type StatusChipProps = {
  className?: string;
  status?: "At risk";
};

function StatusChip({ className, status = "At risk" }: StatusChipProps) {
  return (
    <div className={className || "bg-[var(--color\\/danger-tint,#f8e7e8)] content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} data-node-id="14:56">
      <div className="relative shrink-0 size-[16px]" data-node-id="14:57" data-name="lucide-triangle">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideTriangle} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="14:59">
        At risk
      </p>
    </div>
  );
}

type StatCardProps = {
  className?: string;
  caption?: string;
  label?: string;
  presentation?: "Default";
  showCaption?: boolean;
  value?: string;
};

function StatCard({ className, caption = "TBD", label = "TBD", presentation = "Default", showCaption = true, value = "TBD" }: StatCardProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\\/24,24px)] h-[168px] items-start justify-between p-[var(--space\\/24,24px)] relative rounded-[var(--radius\\/card,12px)] w-[432px]"} data-node-id="34:591">
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="34:592" data-name="label-and-icon">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="34:593">
          {label}
        </p>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Medium'] font-medium gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="34:594" data-name="stat-figure">
        <p className="leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="34:595">
          {value}
        </p>
        {showCaption && (
          <p className="leading-[16px] min-w-full relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-[min-content]" data-node-id="34:596">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}

function AiLabel({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[6px]"} data-node-id="14:200" data-name="ai-label">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:201">
        AI
      </p>
    </div>
  );
}

type TopBarProps = {
  className?: string;
  view?: "Home";
};

function TopBar({ className, view = "Home" }: TopBarProps) {
  return (
    <div className={className || "content-stretch flex h-[72px] items-start relative w-[1200px]"} data-node-id="66:1703">
      <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="66:1704" data-name="Top bar / Home">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="66:1705">
          Home
        </p>
        <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="66:1706" data-name="actions">
          <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="66:1707" data-name="search">
            <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="66:1708" data-name="ghost-control">
              <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1708;14:812" data-name="linked-button-base" />
            </div>
            <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="66:1714" data-name="lucide-search">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
            </div>
          </div>
          <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="66:1717" data-name="copilot">
            <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="66:1718" data-name="secondary-control">
              <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1718;14:327" data-name="linked-button-base" />
            </div>
            <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="66:1724" data-name="copilot-content">
              <div className="relative shrink-0 size-[20px]" data-node-id="66:1725" data-name="lucide-sparkles">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="66:1727">
                Copilot
              </p>
              <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
            </div>
          </div>
          <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="66:1730" data-name="notifications">
            <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="66:1731" data-name="ghost-control">
              <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1731;14:812" data-name="linked-button-base" />
            </div>
            <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="66:1737" data-name="lucide-inbox">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type AvatarProps = {
  className?: string;
  initials?: string;
  size?: "32";
  state?: "Default";
};

function Avatar({ className, initials = "TB", size = "32", state = "Default" }: AvatarProps) {
  return (
    <div className={className || "bg-[var(--color\\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\\/chip,999px)] size-[32px]"} data-node-id="39:1349">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1350">
        {initials}
      </p>
    </div>
  );
}

type SidebarProps = {
  className?: string;
  view?: "Home";
};

function Sidebar({ className, view = "Home" }: SidebarProps) {
  return (
    <div className={className || "content-stretch flex flex-col h-[900px] items-start relative w-[240px]"} data-node-id="56:1428">
      <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="56:1429" data-name="Sidebar / Home">
        <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="56:1430" data-name="top-navigation">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="56:1431" data-name="brand">
            <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="56:1432">
              SDLC Command Center
            </p>
            <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="56:1433">
              PROJECT WORKSPACE
            </p>
          </div>
          <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="56:1434" data-name="home">
            <div className="relative shrink-0 size-[20px]" data-node-id="56:1435" data-name="lucide-house">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideHouse} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="56:1437">
              Home
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="56:1438" data-name="projects">
            <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="56:1439" data-name="group-label">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I56:1439;18:455">
                PROJECTS
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="56:1441" data-name="result-analysis-portal">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="56:1442" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="56:1443">
                  Result Analysis Portal
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="56:1444">
                  Westbridge Institute of Technology
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="56:1445" data-name="faculty-workload-planner">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="56:1446" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="56:1447">
                  Faculty Workload Planner
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="56:1448">
                  Westbridge Institute of Technology
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="56:1449" data-name="library-seat-booking">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="56:1450" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="56:1451">
                  Library Seat Booking
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="56:1452">
                  Northfield College
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="56:1453" data-name="alumni-directory">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="56:1454" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="56:1455">
                  Alumni Directory
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="56:1456">
                  Northfield College
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="56:1457" data-name="pinned-utilities">
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="56:1458" data-name="utility-links">
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="56:1459" data-name="document-library">
              <div className="relative shrink-0 size-[20px]" data-node-id="56:1460" data-name="lucide-files">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="56:1462">
                Document library
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="56:1463" data-name="settings">
              <div className="relative shrink-0 size-[20px]" data-node-id="56:1464" data-name="lucide-settings">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="56:1466">
                Settings
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="56:1467" data-name="divider" />
          <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="56:1468" data-name="user-block">
            <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="56:1471" data-name="user-name-and-role">
              <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="56:1472">
                Aarav Mehta
              </p>
              <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="56:1473">
                Platform Admin
              </p>
            </div>
            <div className="relative shrink-0 size-[16px]" data-node-id="56:1474" data-name="lucide-chevron-down">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function S04ClientDashboard() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="155:1388" data-name="S04 Client dashboard / 1440">
      <Sidebar className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" />
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="155:1390" data-name="main">
        <TopBar className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" />
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="155:1392" data-name="workspace-area">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px relative w-[1104px]" data-node-id="155:1393" data-name="Client workspace">
            <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] w-full" data-node-id="155:1474">
              Westbridge Institute of Technology
            </p>
            <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="155:1475" data-name="Client portfolio summary">
              <StatCard caption="" className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] h-[124px] items-start justify-between min-w-px p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)]" label="Projects" showCaption={false} value="2" />
              <StatCard caption="" className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] h-[124px] items-start justify-between min-w-px p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)]" label="Approvals waiting" showCaption={false} value="2" />
              <StatCard caption="" className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] h-[124px] items-start justify-between min-w-px p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)]" label="Open alerts" showCaption={false} value="5" />
              <StatCard caption="" className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] h-[124px] items-start justify-between min-w-px p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)]" label="Due in 14 days" showCaption={false} value="4" />
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="155:1500" data-name="Client projects">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="155:1501">
                Projects
              </p>
              <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="155:1502" data-name="Westbridge project cards">
                <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[160px] items-start justify-between p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[357.333px]" data-node-id="155:1503" data-annotations="Click opens the Project dashboard for Result Analysis Portal." data-name="Result Analysis Portal">
                  <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I155:1503;34:873" data-name="project-summary">
                    <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I155:1503;34:874" data-name="project-heading">
                      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px overflow-clip relative" data-node-id="I155:1503;34:875" data-name="project-title-and-client">
                        <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I155:1503;34:876">
                          Result Analysis Portal
                        </p>
                        <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I155:1503;34:877">
                          Westbridge Institute of Technology
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I155:1503;34:883" data-name="project-progress">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-[20px] items-center justify-center min-w-px relative" data-node-id="I155:1503;34:884" data-name="progress-bar">
                      <div className="flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I155:1503;34:884;18:229" style={{ backgroundImage: "linear-gradient(90deg, var(--color\\/success,rgb(90, 138, 110)) 0%, var(--color\\/success,rgb(90, 138, 110)) 52%, var(--color\\/border,rgb(230, 230, 230)) 52%, var(--color\\/border,rgb(230, 230, 230)) 100%)" }} data-name="track" />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I155:1503;34:886">
                      52%
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I155:1503;34:887" data-name="figure-and-arrow">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/16,16px)] items-center min-w-px overflow-clip relative" data-node-id="I155:1503;34:888" data-name="figure-and-chips">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I155:1503;34:889" data-name="module-count">
                        <p className="font-['Inter:Medium'] font-medium leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)]" data-node-id="I155:1503;34:890">
                          10
                        </p>
                        <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I155:1503;34:891">
                          modules
                        </p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] items-center min-w-px overflow-clip relative" data-node-id="I155:1503;34:892" data-name="project-chips">
                        <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I155:1503;34:893" data-name="role">
                          <div className="relative shrink-0 size-[16px]" data-node-id="I155:1503;34:893;14:107" data-name="lucide-user">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                          </div>
                          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I155:1503;34:893;14:110">
                            Platform Admin
                          </p>
                        </div>
                        <StatusChip className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
                      </div>
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="I155:1503;34:902" data-name="lucide-arrow">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideArrow} />
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[160px] items-start justify-between p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[357.333px]" data-node-id="155:1532" data-annotations="Click opens the Project dashboard for Faculty Workload Planner." data-name="Faculty Workload Planner">
                  <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I155:1532;34:690" data-name="project-summary">
                    <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I155:1532;34:691" data-name="project-heading">
                      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px overflow-clip relative" data-node-id="I155:1532;34:692" data-name="project-title-and-client">
                        <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I155:1532;34:693">
                          Faculty Workload Planner
                        </p>
                        <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I155:1532;34:694">
                          Westbridge Institute of Technology
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I155:1532;34:700" data-name="project-progress">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-[20px] items-center justify-center min-w-px relative" data-node-id="I155:1532;34:701" data-name="progress-bar">
                      <div className="flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I155:1532;34:701;18:229" style={{ backgroundImage: "linear-gradient(90deg, var(--color\\/success,rgb(90, 138, 110)) 0%, var(--color\\/success,rgb(90, 138, 110)) 33%, var(--color\\/border,rgb(230, 230, 230)) 33%, var(--color\\/border,rgb(230, 230, 230)) 100%)" }} data-name="track" />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I155:1532;34:703">
                      33%
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I155:1532;34:704" data-name="figure-and-arrow">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/16,16px)] items-center min-w-px overflow-clip relative" data-node-id="I155:1532;34:705" data-name="figure-and-chips">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I155:1532;34:706" data-name="module-count">
                        <p className="font-['Inter:Medium'] font-medium leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)]" data-node-id="I155:1532;34:707">
                          9
                        </p>
                        <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I155:1532;34:708">
                          modules
                        </p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] items-center min-w-px overflow-clip relative" data-node-id="I155:1532;34:709" data-name="project-chips">
                        <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I155:1532;34:710" data-name="role">
                          <div className="relative shrink-0 size-[16px]" data-node-id="I155:1532;34:710;14:107" data-name="lucide-user">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                          </div>
                          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I155:1532;34:710;14:110">
                            Platform Admin
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="I155:1532;34:715" data-name="lucide-arrow">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideArrow} />
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border-input,#8a8a8a)] border-dashed content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[160px] items-center justify-center overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-[357.333px]" data-node-id="155:1557" data-annotations="Click opens the Add project dialog." data-name="Add a project">
                  <IconPlusM className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="155:1559">
                    Add a project
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="155:1560" data-name="Upcoming deadlines">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="155:1561">
                Upcoming deadlines
              </p>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="155:1562" data-name="Deadline rows">
                <DeadlineRow className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" date="Dec 10" module="Data browser" title="UAT sign-off" />
                <DeadlineRow className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" date="Dec 12" module="Master data" title="Analysis complete" />
                <DeadlineRow className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" date="Dec 15" module="Exports" title="Design re-approval" />
                <DeadlineRow className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" date="Dec 18" module="Batch fetch" title="Development complete" />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="155:1395" data-name="footer">
            <p className="relative shrink-0" data-node-id="155:1396">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="155:1397">
              Concept · Sample data
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
SUPER CRITICAL: The generated React+Tailwind code MUST be converted to match the target project's technology stack and styling system.
1. Analyze the target codebase to identify: technology stack, styling approach, component patterns, and design tokens
2. Convert React syntax to the target framework/library
3. Transform all Tailwind classes to the target styling system while preserving exact visual design
4. Follow the project's existing patterns and conventions
DO NOT install any Tailwind as a dependency unless the user instructs you to do so.

Node ids have been added to the code as data attributes, e.g. `data-node-id="1:2"`.
These styles are contained in the design: title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), ui-24: Font(family: "Inter", style: Medium, size: 24, weight: 500, lineHeight: 32, letterSpacing: 0), ui-20: Font(family: "Inter", style: Medium, size: 20, weight: 500, lineHeight: 28, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
Some elements have annotation data attributes. They provide extra information about how the element should be implemented.IMPORTANT: Do not ignore these annotation attributes. They should not appear in your final code.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/321/media_0.png]