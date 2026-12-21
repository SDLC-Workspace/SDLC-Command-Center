const assetPathPrefix = "../../assets";
const imgLucidePlus = `${assetPathPrefix}/48cdb57ac5186b1d.svg`;
const imgLucidePlus1 = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucideHouse = `${assetPathPrefix}/1add0d9b7089c7e9.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgLucideDown = `${assetPathPrefix}/238a9965c19f59ae.svg`;
const imgToggleControl = `${assetPathPrefix}/c63777ba78c4b3e2.svg`;
const imgToggleControl1 = `${assetPathPrefix}/871c33b06e485087.svg`;

type ButtonProps = {
  className?: string;
  iconM?: React.ReactNode | null;
  label?: string;
  leadingIcon?: boolean;
  size?: "M";
  state?: "Default";
  type?: "Primary" | "Secondary";
};

function Button({ className, iconM = null, label = "Button", leadingIcon = false, size = "M", state = "Default", type = "Primary" }: ButtonProps) {
  const isPrimaryAndMAndDefault = type === "Primary" && size === "M" && state === "Default";
  const isSecondaryAndMAndDefault = type === "Secondary" && size === "M" && state === "Default";
  return (
    <div className={className || "content-stretch flex h-[40px] items-center justify-center px-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/control,8px)] w-[160px]"} id={isSecondaryAndMAndDefault ? "node-14_326" : "node-14_232"}>
      <div className={`${String.raw`absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)] `}${isSecondaryAndMAndDefault ? String.raw`bg-[var(--color\/button-secondary,#e6e6e6)]` : String.raw`bg-[var(--color\/ink,black)]`}`} id={isSecondaryAndMAndDefault ? "node-14_327" : "node-14_233"} data-name="linked-button-base" />
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" id={isSecondaryAndMAndDefault ? "node-14_329" : "node-14_235"} data-name="button-content">
        {isPrimaryAndMAndDefault &&
          leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:236" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:236;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus} />
              </div>
            </div>
          ))}
        {isPrimaryAndMAndDefault && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="14:239">
            {label}
          </p>
        )}
        {isSecondaryAndMAndDefault &&
          leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:330" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:330;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus1} />
              </div>
            </div>
          ))}
        {isSecondaryAndMAndDefault && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:333">
            {label}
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

export default function S28Settings() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="173:3007" data-name="S28 Settings / 1440">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="173:3008" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I173:3008;56:1429" data-name="Sidebar / Home">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I173:3008;56:1430" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I173:3008;56:1431" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I173:3008;56:1432">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I173:3008;56:1433">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I173:3008;56:1434" data-name="home">
              <div className="relative shrink-0 size-[20px]" data-node-id="I173:3008;56:1435" data-name="lucide-house">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideHouse} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I173:3008;56:1437">
                Home
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I173:3008;56:1438" data-name="projects">
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I173:3008;56:1439" data-name="group-label">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I173:3008;56:1439;18:455">
                  PROJECTS
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I173:3008;56:1441" data-name="result-analysis-portal">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I173:3008;56:1442" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I173:3008;56:1443">
                    Result Analysis Portal
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I173:3008;56:1444">
                    Westbridge Institute of Technology
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I173:3008;56:1445" data-name="faculty-workload-planner">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I173:3008;56:1446" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I173:3008;56:1447">
                    Faculty Workload Planner
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I173:3008;56:1448">
                    Westbridge Institute of Technology
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I173:3008;56:1449" data-name="library-seat-booking">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I173:3008;56:1450" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I173:3008;56:1451">
                    Library Seat Booking
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I173:3008;56:1452">
                    Northfield College
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I173:3008;56:1453" data-name="alumni-directory">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I173:3008;56:1454" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I173:3008;56:1455">
                    Alumni Directory
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I173:3008;56:1456">
                    Northfield College
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I173:3008;56:1457" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I173:3008;56:1458" data-name="utility-links">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I173:3008;56:1459" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I173:3008;56:1460" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I173:3008;56:1462">
                  Document library
                </p>
              </div>
              <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I173:3008;56:1463" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I173:3008;56:1464" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I173:3008;56:1466">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I173:3008;56:1467" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I173:3008;56:1468" data-name="user-block">
              <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I173:3008;56:1471" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I173:3008;56:1472">
                  Aarav Mehta
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I173:3008;56:1473">
                  Platform Admin
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I173:3008;56:1474" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="173:3009" data-name="main">
        <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-node-id="173:3010" data-name="top-bar">
          <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="I173:3010;66:1704" data-name="Top bar / Home">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I173:3010;66:1705">
              Settings
            </p>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="I173:3010;66:1706" data-name="actions">
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I173:3010;66:1707" data-name="search">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I173:3010;66:1708" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I173:3010;66:1708;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I173:3010;66:1714" data-name="lucide-search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="I173:3010;66:1717" data-name="copilot">
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I173:3010;66:1718" data-name="secondary-control">
                  <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I173:3010;66:1718;14:327" data-name="linked-button-base" />
                </div>
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="I173:3010;66:1724" data-name="copilot-content">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I173:3010;66:1725" data-name="lucide-sparkles">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I173:3010;66:1727">
                    Copilot
                  </p>
                  <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I173:3010;66:1730" data-name="notifications">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I173:3010;66:1731" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I173:3010;66:1731;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I173:3010;66:1737" data-name="lucide-inbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="173:3011" data-name="workspace-area">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px overflow-clip relative w-full" data-node-id="173:3012" data-name="Settings workspace">
            <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-[960px]" data-node-id="173:3113" data-name="Settings form">
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="173:3114" data-name="Settings header">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="173:3126">
                  Settings
                </p>
                <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[152px]" label="Save changes" />
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="173:3115" data-name="Profile">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="173:3135">
                  Profile
                </p>
                <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="173:3136" data-name="Profile fields">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/8,8px)] items-start min-w-px relative" data-node-id="173:3137" data-name="Name">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I173:3137;18:556">
                      Name
                    </p>
                    <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I173:3137;18:557" data-name="control">
                      <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I173:3137;18:558" data-name="linked-control">
                        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="I173:3137;18:558;5:109">
                          Aarav Mehta
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/8,8px)] items-start min-w-px relative" data-node-id="173:3144" data-name="Email (read-only)">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I173:3144;18:585">
                      Email (read-only)
                    </p>
                    <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I173:3144;18:586" data-name="control">
                      <div className="bg-[var(--color\/section,#f7f7f7)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I173:3144;18:587" data-name="linked-control">
                        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="I173:3144;18:587;5:109">
                          aarav.mehta@example.com
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/8,8px)] items-start min-w-px relative" data-node-id="173:3151" data-name="Time zone">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I173:3151;18:723">
                      Time zone
                    </p>
                    <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I173:3151;18:724" data-name="control">
                      <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I173:3151;18:725" data-name="linked-control">
                        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="I173:3151;18:725;5:116">
                          (UTC+05:30) Kolkata
                        </p>
                        <div className="relative shrink-0 size-[20px]" data-node-id="I173:3151;18:725;5:117" data-name="lucide-down">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideDown} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="173:3116" data-name="Notifications">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="173:3160">
                  Notifications
                </p>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="173:3161" data-name="Notification preferences">
                  <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="173:3162" data-name="Approvals preference">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="173:3163" data-name="Approvals text">
                      <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="173:3164">
                        Approvals
                      </p>
                      <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="173:3165">
                        Approval requests and decisions.
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[40px]" data-node-id="173:3166" data-name="Approvals · On">
                      <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-node-id="I173:3166;18:1701" data-name="control-lane">
                        <div className="h-[24px] relative shrink-0 w-[40px]" data-node-id="I173:3166;18:1702" data-name="toggle-control">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgToggleControl} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="173:3173" data-name="Mentions preference">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="173:3174" data-name="Mentions text">
                      <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="173:3175">
                        Mentions
                      </p>
                      <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="173:3176">
                        When someone mentions you.
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[40px]" data-node-id="173:3177" data-name="Mentions · On">
                      <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-node-id="I173:3177;18:1701" data-name="control-lane">
                        <div className="h-[24px] relative shrink-0 w-[40px]" data-node-id="I173:3177;18:1702" data-name="toggle-control">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgToggleControl} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="173:3184" data-name="Assigned activities preference">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="173:3185" data-name="Assigned activities text">
                      <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="173:3186">
                        Assigned activities
                      </p>
                      <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="173:3187">
                        When an activity is assigned to you.
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[40px]" data-node-id="173:3188" data-name="Assigned activities · On">
                      <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-node-id="I173:3188;18:1701" data-name="control-lane">
                        <div className="h-[24px] relative shrink-0 w-[40px]" data-node-id="I173:3188;18:1702" data-name="toggle-control">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgToggleControl} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="173:3195" data-name="Alerts preference">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="173:3196" data-name="Alerts text">
                      <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="173:3197">
                        Alerts
                      </p>
                      <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="173:3198">
                        Alerts from projects you can access.
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[40px]" data-node-id="173:3199" data-name="Alerts · On">
                      <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-node-id="I173:3199;18:1701" data-name="control-lane">
                        <div className="h-[24px] relative shrink-0 w-[40px]" data-node-id="I173:3199;18:1702" data-name="toggle-control">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgToggleControl} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[48px] items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="173:3206" data-name="Replies preference">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="173:3207" data-name="Replies text">
                      <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="173:3208">
                        Replies
                      </p>
                      <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="173:3209">
                        New replies in conversations you follow.
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[40px]" data-node-id="173:3210" data-name="Replies · Off">
                      <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-node-id="I173:3210;18:1634" data-name="control-lane">
                        <div className="h-[24px] relative shrink-0 w-[40px]" data-node-id="I173:3210;18:1635" data-name="toggle-control">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgToggleControl1} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex items-center justify-between overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="173:3117" data-name="Account">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="173:3217" data-name="Account details">
                  <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)]" data-node-id="173:3218">
                    Account
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="173:3219">
                    End your session on this device.
                  </p>
                </div>
                <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[104px]" label="Sign out" type="Secondary" />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="173:3034" data-name="footer">
            <p className="relative shrink-0" data-node-id="173:3035">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="173:3036">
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
These styles are contained in the design: title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/342/media_0.png]