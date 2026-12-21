const assetPathPrefix = "../../assets";
const imgLucidePlus = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucideInfo = `${assetPathPrefix}/164baa11b33e811e.svg`;
const imgLucideHourglass = `${assetPathPrefix}/b65a777122f91401.svg`;
const imgLucideExpand = `${assetPathPrefix}/ec939f8d4a8c1514.svg`;
const imgLucideX = `${assetPathPrefix}/f8e991bb336fde15.svg`;
const imgLucideHouse = `${assetPathPrefix}/1add0d9b7089c7e9.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgLucideCalendar = `${assetPathPrefix}/4514c6d557d6770c.svg`;
const imgLucideDown = `${assetPathPrefix}/238a9965c19f59ae.svg`;

type ButtonProps = {
  className?: string;
  iconM?: React.ReactNode | null;
  label?: string;
  leadingIcon?: boolean;
  size?: "M";
  state?: "Default";
  type?: "Secondary";
};

function Button({ className, iconM = null, label = "Button", leadingIcon = false, size = "M", state = "Default", type = "Secondary" }: ButtonProps) {
  return (
    <div className={className || "content-stretch flex h-[40px] items-center justify-center px-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/control,8px)] w-[160px]"} data-node-id="14:326">
      <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="14:327" data-name="linked-button-base" />
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="14:329" data-name="button-content">
        {leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:330" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:330;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus} />
              </div>
            </div>
          ))}
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:333">
          {label}
        </p>
      </div>
    </div>
  );
}

type ButtonGhostProps = {
  className?: string;
  kind?: "ghost";
  label?: string;
  state?: "default";
};

function ButtonGhost({ className, kind = "ghost", label = "TBD", state = "default" }: ButtonGhostProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border-[length:var(--border\\/width,1px)] border-[var(--color\\/page,white)] border-solid content-stretch flex gap-[var(--space\\/8,8px)] h-[var(--size\\/control,40px)] items-center justify-center p-[var(--space\\/0,0px)] relative rounded-[var(--radius\\/control,8px)] w-[160px]"} data-node-id="5:96">
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="5:97">
        {label}
      </p>
    </div>
  );
}

type BannerProps = {
  className?: string;
  message?: string;
  showAction?: boolean;
  tone?: "Info";
};

function Banner({ className, message = "TBD", showAction = true, tone = "Info" }: BannerProps) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/16,16px)] items-center p-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/card,12px)] w-[1296px]"} data-node-id="36:2167">
      <div className="relative shrink-0 size-[20px]" data-node-id="36:2168" data-name="lucide-info">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInfo} />
      </div>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="36:2171">
        {message}
      </p>
      {showAction && <ButtonGhost className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/page,white)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center justify-center p-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0" />}
    </div>
  );
}

type StatusChipProps = {
  className?: string;
  status?: "In review";
};

function StatusChip({ className, status = "In review" }: StatusChipProps) {
  return (
    <div className={className || "bg-[var(--color\\/warning-tint,#fbf1e2)] content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} data-node-id="14:38">
      <div className="relative shrink-0 size-[16px]" data-node-id="14:39" data-name="lucide-hourglass">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideHourglass} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/warning-text,#8f5a12)] whitespace-nowrap" data-node-id="14:41">
        In review
      </p>
    </div>
  );
}

type SlideOverPanelProps = {
  className?: string;
  children?: React.ReactNode | null;
  showExpand?: boolean;
  showFooter?: boolean;
  title?: string;
  width?: "560";
};

function SlideOverPanel({ className, children = null, showExpand = true, showFooter = true, title = "TBD", width = "560" }: SlideOverPanelProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border-[var(--color\\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-col h-[900px] items-start relative w-[560px]"} data-node-id="36:2100">
      <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/24,24px)] relative shrink-0 w-full" data-node-id="36:2101" data-name="panel-header">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Newsreader:SemiBold'] font-semibold leading-[40px] min-w-px relative text-[32px] text-[color:var(--color\/ink,black)]" data-node-id="36:2102">
          {title}
        </p>
        <div className="content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="36:2103" data-name="panel-actions">
          {showExpand && (
            <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-node-id="36:2104" data-name="expand-action">
              <div className="relative shrink-0 size-[20px]" data-node-id="36:2105" data-name="lucide-expand">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideExpand} />
              </div>
            </div>
          )}
          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-node-id="36:2107" data-name="close-action">
            <div className="relative shrink-0 size-[20px]" data-node-id="36:2108" data-name="lucide-x">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideX} />
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px overflow-x-clip overflow-y-auto relative w-full" data-node-id="36:2110" data-name="panel-body-scroll">
        <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip p-[var(--space\/24,24px)] relative shrink-0 w-full" data-node-id="36:2111" data-name="Panel body">
          {children || (
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="36:2112">
              TBD
            </p>
          )}
        </div>
      </div>
      {showFooter && (
        <div className="border-[var(--color\/border,#e6e6e6)] border-solid border-t content-stretch flex gap-[var(--space\/8,8px)] items-center justify-end overflow-clip p-[var(--space\/24,24px)] relative shrink-0 w-full" data-node-id="36:2113" data-name="panel-footer">
          <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="TBD" />
        </div>
      )}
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

export default function S27AuditLog() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="171:3127" data-name="S27 Audit log / 1440">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="171:3128" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I171:3128;56:1429" data-name="Sidebar / Home">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I171:3128;56:1430" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I171:3128;56:1431" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I171:3128;56:1432">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:3128;56:1433">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I171:3128;56:1434" data-name="home">
              <div className="relative shrink-0 size-[20px]" data-node-id="I171:3128;56:1435" data-name="lucide-house">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideHouse} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3128;56:1437">
                Home
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I171:3128;56:1438" data-name="projects">
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I171:3128;56:1439" data-name="group-label">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I171:3128;56:1439;18:455">
                  PROJECTS
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:3128;56:1441" data-name="result-analysis-portal">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I171:3128;56:1442" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:3128;56:1443">
                    Result Analysis Portal
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:3128;56:1444">
                    Westbridge Institute of Technology
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:3128;56:1445" data-name="faculty-workload-planner">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I171:3128;56:1446" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:3128;56:1447">
                    Faculty Workload Planner
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:3128;56:1448">
                    Westbridge Institute of Technology
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:3128;56:1449" data-name="library-seat-booking">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I171:3128;56:1450" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:3128;56:1451">
                    Library Seat Booking
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:3128;56:1452">
                    Northfield College
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:3128;56:1453" data-name="alumni-directory">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I171:3128;56:1454" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:3128;56:1455">
                    Alumni Directory
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:3128;56:1456">
                    Northfield College
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I171:3128;56:1457" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I171:3128;56:1458" data-name="utility-links">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:3128;56:1459" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I171:3128;56:1460" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3128;56:1462">
                  Document library
                </p>
              </div>
              <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:3128;56:1463" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I171:3128;56:1464" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3128;56:1466">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I171:3128;56:1467" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I171:3128;56:1468" data-name="user-block">
              <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I171:3128;56:1471" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:3128;56:1472">
                  Aarav Mehta
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:3128;56:1473">
                  Platform Admin
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I171:3128;56:1474" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="171:3129" data-name="main">
        <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-node-id="171:3130" data-name="top-bar">
          <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/24,24px)] relative" data-node-id="I171:3130;66:1704" data-name="Top bar / Home">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I171:3130;66:1705">
              Settings
            </p>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="I171:3130;66:1706" data-name="actions">
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I171:3130;66:1707" data-name="search">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I171:3130;66:1708" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I171:3130;66:1708;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I171:3130;66:1714" data-name="lucide-search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="I171:3130;66:1717" data-name="copilot">
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I171:3130;66:1718" data-name="secondary-control">
                  <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I171:3130;66:1718;14:327" data-name="linked-button-base" />
                </div>
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="I171:3130;66:1724" data-name="copilot-content">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I171:3130;66:1725" data-name="lucide-sparkles">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I171:3130;66:1727">
                    Copilot
                  </p>
                  <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I171:3130;66:1730" data-name="notifications">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I171:3130;66:1731" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I171:3130;66:1731;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I171:3130;66:1737" data-name="lucide-inbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/48,48px)] relative w-full" data-node-id="171:3131" data-name="workspace-area">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px overflow-clip relative w-full" data-node-id="171:3132" data-name="Audit log workspace">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="171:3233" data-name="Page heading">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)]" data-node-id="171:3261">
                Audit log
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="171:3262">
                Who changed what, and when.
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3234" data-name="Audit filters">
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[135px]" data-node-id="171:3263" data-name="Date range">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:3263;18:842">
                  Date range
                </p>
                <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I171:3263;18:843" data-name="control">
                  <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/8,8px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I171:3263;18:844" data-name="linked-control">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I171:3263;18:844;5:109">
                      All dates
                    </p>
                  </div>
                  <div className="-translate-y-1/2 absolute right-[16px] size-[20px] top-1/2" data-node-id="I171:3263;18:846" data-name="lucide-calendar">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCalendar} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[128px]" data-node-id="171:3273" data-name="User">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:3273;18:688">
                  User
                </p>
                <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I171:3273;18:689" data-name="control">
                  <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/8,8px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I171:3273;18:690" data-name="linked-control">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I171:3273;18:690;5:116">
                      All users
                    </p>
                    <div className="relative shrink-0 size-[20px]" data-node-id="I171:3273;18:690;5:117" data-name="lucide-down">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideDown} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[147px]" data-node-id="171:3282" data-name="Project">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:3282;18:688">
                  Project
                </p>
                <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I171:3282;18:689" data-name="control">
                  <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/8,8px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I171:3282;18:690" data-name="linked-control">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I171:3282;18:690;5:116">
                      All projects
                    </p>
                    <div className="relative shrink-0 size-[20px]" data-node-id="I171:3282;18:690;5:117" data-name="lucide-down">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideDown} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[134px]" data-node-id="171:3291" data-name="Action">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:3291;18:688">
                  Action
                </p>
                <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I171:3291;18:689" data-name="control">
                  <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/8,8px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I171:3291;18:690" data-name="linked-control">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I171:3291;18:690;5:116">
                      All actions
                    </p>
                    <div className="relative shrink-0 size-[20px]" data-node-id="I171:3291;18:690;5:117" data-name="lucide-down">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideDown} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="171:3235" data-name="Audit entries">
              <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="171:3300" data-name="Table header">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center pl-[var(--space\/16,16px)] pr-[var(--space\/8,8px)] relative shrink-0 w-[112px]" data-node-id="171:3301" data-name="Time">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I171:3301;36:1287">
                    Time
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[102px]" data-node-id="171:3305" data-name="Actor">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I171:3305;36:1287">
                    Actor
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[145px]" data-node-id="171:3309" data-name="Action">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I171:3309;36:1287">
                    Action
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[111px]" data-node-id="171:3313" data-name="Item">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I171:3313;36:1287">
                    Item
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[120px]" data-node-id="171:3317" data-name="Project">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I171:3317;36:1287">
                    Project
                  </p>
                </div>
              </div>
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[64px] items-center overflow-clip relative shrink-0 w-full" data-node-id="171:3321" data-name="Edited SRS v3">
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center pl-[var(--space\/16,16px)] pr-[var(--space\/8,8px)] relative shrink-0 w-[112px]" data-node-id="171:3322" data-name="Time">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/secondary,#454545)] text-ellipsis whitespace-nowrap" data-node-id="I171:3322;36:1323">
                    Dec 6, 14:10
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[102px]" data-node-id="171:3324" data-name="Actor">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3324;36:1307">
                    Meera Iyer
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[145px]" data-node-id="171:3326" data-name="Action">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3326;36:1307">
                    Edited SRS v3
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[111px]" data-node-id="171:3328" data-name="Item">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3328;36:1307">
                    Exports SRS
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[120px]" data-node-id="171:3330" data-name="Project">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3330;36:1307">
                    Result Analysis Portal
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color\/success-tint,#eaf2ed)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[64px] items-center overflow-clip relative shrink-0 w-full" data-node-id="171:3332" data-name="Approval invalidated · Selected">
                <div className="absolute bg-[var(--color\/success-text,#3f6f55)] h-[64px] left-0 top-0 w-[3px]" data-node-id="171:3333" data-name="Selected row indicator" />
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center pl-[var(--space\/16,16px)] pr-[var(--space\/8,8px)] relative shrink-0 w-[112px]" data-node-id="171:3334" data-name="Time">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/secondary,#454545)] text-ellipsis whitespace-nowrap" data-node-id="I171:3334;36:1323">
                    Dec 6, 14:10
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[102px]" data-node-id="171:3336" data-name="Actor">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3336;36:1307">
                    System
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[145px]" data-node-id="171:3338" data-name="Action">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/success-text,#3f6f55)]" data-node-id="I171:3338;36:1307">
                    Approval invalidated
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[111px]" data-node-id="171:3340" data-name="Item">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3340;36:1307">
                    Exports design
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[120px]" data-node-id="171:3342" data-name="Project">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3342;36:1307">
                    Result Analysis Portal
                  </p>
                </div>
              </div>
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[64px] items-center overflow-clip relative shrink-0 w-full" data-node-id="171:3344" data-name="Changed role">
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center pl-[var(--space\/16,16px)] pr-[var(--space\/8,8px)] relative shrink-0 w-[112px]" data-node-id="171:3345" data-name="Time">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/secondary,#454545)] text-ellipsis whitespace-nowrap" data-node-id="I171:3345;36:1323">
                    Dec 5, 10:32
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[102px]" data-node-id="171:3347" data-name="Actor">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3347;36:1307">
                    Aarav Mehta
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[145px]" data-node-id="171:3349" data-name="Action">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3349;36:1307">
                    Changed role
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[111px]" data-node-id="171:3351" data-name="Item">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3351;36:1307">
                    Neha Joshi
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[120px]" data-node-id="171:3353" data-name="Project">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3353;36:1307">
                    Result Analysis Portal
                  </p>
                </div>
              </div>
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[64px] items-center overflow-clip relative shrink-0 w-full" data-node-id="171:3355" data-name="Shared with client">
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center pl-[var(--space\/16,16px)] pr-[var(--space\/8,8px)] relative shrink-0 w-[112px]" data-node-id="171:3356" data-name="Time">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/secondary,#454545)] text-ellipsis whitespace-nowrap" data-node-id="I171:3356;36:1323">
                    Dec 4, 16:05
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[102px]" data-node-id="171:3358" data-name="Actor">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3358;36:1307">
                    Meera Iyer
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[145px]" data-node-id="171:3360" data-name="Action">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3360;36:1307">
                    Shared with client
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[111px]" data-node-id="171:3362" data-name="Item">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3362;36:1307">
                    Design document v2
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[120px]" data-node-id="171:3364" data-name="Project">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3364;36:1307">
                    Result Analysis Portal
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[64px] items-center overflow-clip relative shrink-0 w-full" data-node-id="171:3366" data-name="Changed exit criteria">
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center pl-[var(--space\/16,16px)] pr-[var(--space\/8,8px)] relative shrink-0 w-[112px]" data-node-id="171:3367" data-name="Time">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/secondary,#454545)] text-ellipsis whitespace-nowrap" data-node-id="I171:3367;36:1323">
                    Dec 3, 09:12
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[102px]" data-node-id="171:3369" data-name="Actor">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3369;36:1307">
                    Meera Iyer
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[145px]" data-node-id="171:3371" data-name="Action">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3371;36:1307">
                    Changed exit criteria
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[111px]" data-node-id="171:3373" data-name="Item">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I171:3373;36:1307">
                    Master data
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[64px] items-center px-[var(--space\/8,8px)] relative shrink-0 w-[120px]" data-node-id="171:3375" data-name="Project">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:3375;36:1307">
                    Result Analysis Portal
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="171:3154" data-name="footer">
            <p className="relative shrink-0" data-node-id="171:3155">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="171:3156">
              Concept · Sample data
            </p>
          </div>
        </div>
      </div>
      <SlideOverPanel className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-col h-full items-start relative shrink-0 w-[560px]" showExpand={false} showFooter={false} title="Approval invalidated">
        <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3378" data-name="Selected event">
          <div className="[word-break:break-word] bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start not-italic overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full whitespace-nowrap" data-node-id="171:3380" data-name="Event metadata">
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3382" data-name="Metadata row">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px overflow-clip relative" data-node-id="171:3384" data-name="Time">
                <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="171:3386">
                  Time
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="171:3388">
                  Dec 6, 14:10
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px overflow-clip relative" data-node-id="171:3390" data-name="Actor">
                <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="171:3392">
                  Actor
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="171:3394">
                  System
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3396" data-name="Metadata row">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px overflow-clip relative" data-node-id="171:3398" data-name="Item">
                <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="171:3400">
                  Item
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="171:3402">
                  Exports design
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px overflow-clip relative" data-node-id="171:3404" data-name="Project">
                <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="171:3406">
                  Project
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="171:3408">
                  Result Analysis Portal
                </p>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="171:3410">
            Reason: SRS edited
          </p>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3412" data-name="Status comparison">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="171:3414">
              Status change
            </p>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="171:3416" data-name="Before and after">
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/8,8px)] items-start min-w-px overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="171:3418" data-name="Before">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="171:3420">
                  Before
                </p>
                <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="171:3426" data-name="Approved">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I171:3426;14:47" data-name="lucide-check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I171:3426;14:50">
                    Approved
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/8,8px)] items-start min-w-px overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="171:3428" data-name="After">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="171:3430">
                  After
                </p>
                <StatusChip className="bg-[var(--color\/warning-tint,#fbf1e2)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal gap-[var(--space\/8,8px)] items-center leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="171:3437" data-name="Request ID">
            <p className="relative shrink-0 text-[color:var(--color\/secondary,#454545)]" data-node-id="171:3439">
              Request ID
            </p>
            <p className="relative shrink-0 text-[color:var(--color\/ink,black)]" data-node-id="171:3441">
              TBD
            </p>
          </div>
          <Banner className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" message="Entries cannot be edited or deleted." showAction={false} />
        </div>
      </SlideOverPanel>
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
These styles are contained in the design: title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-20: Font(family: "Inter", style: Medium, size: 20, weight: 500, lineHeight: 28, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/341/media_0.png]