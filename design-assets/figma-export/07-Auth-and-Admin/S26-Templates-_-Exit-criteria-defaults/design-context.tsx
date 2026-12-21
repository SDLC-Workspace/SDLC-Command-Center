const assetPathPrefix = "../../assets";
const imgLucideHand = `${assetPathPrefix}/b72fee0facce1846.svg`;
const imgLucideCheck = `${assetPathPrefix}/4bba9036d25ba3fc.svg`;
const imgLucideHouse = `${assetPathPrefix}/1add0d9b7089c7e9.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgChevron = `${assetPathPrefix}/553051a4bfd021fb.svg`;
const imgChevron1 = `${assetPathPrefix}/0120a99521342418.svg`;

type CriterionTypeChipProps = {
  className?: string;
  type?: "Manual" | "Approval";
};

function CriterionTypeChip({ className, type = "Manual" }: CriterionTypeChipProps) {
  const isApproval = type === "Approval";
  const isManual = type === "Manual";
  return (
    <div className={className || "border border-[var(--color\\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} id={isApproval ? "node-14_175" : "node-14_168"}>
      {isManual && (
        <>
          <div className="relative shrink-0 size-[16px]" data-node-id="14:169" data-name="lucide-hand">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideHand} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:174">
            Manual
          </p>
        </>
      )}
      {isApproval && (
        <>
          <div className="relative shrink-0 size-[16px]" data-node-id="14:176" data-name="lucide-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:179">
            Approval
          </p>
        </>
      )}
    </div>
  );
}

type UnderlineTabProps = {
  className?: string;
  count?: "Off";
  label?: string;
  state?: "Default" | "Selected";
};

function UnderlineTab({ className, count = "Off", label = "TBD", state = "Default" }: UnderlineTabProps) {
  const isSelectedAndOff = state === "Selected" && count === "Off";
  return (
    <div className={className || "content-stretch flex gap-[var(--space\\/8,8px)] h-[48px] items-center justify-center px-[12px] relative w-[160px]"} id={isSelectedAndOff ? "node-18_482" : "node-18_472"}>
      {state === "Default" && count === "Off" && (
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:473">
          {label}
        </p>
      )}
      {isSelectedAndOff && (
        <>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:483">
            {label}
          </p>
          <div className="absolute bg-[var(--color\/ink,black)] h-[2px] left-0 top-[46px] w-[160px]" data-node-id="18:484" data-name="selected-underline" />
        </>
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

export default function S26TemplatesExitCriteriaDefaults() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="171:2756" data-name="S26 Templates / Exit criteria defaults">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="171:2757" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I171:2757;56:1429" data-name="Sidebar / Home">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I171:2757;56:1430" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I171:2757;56:1431" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I171:2757;56:1432">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:2757;56:1433">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I171:2757;56:1434" data-name="home">
              <div className="relative shrink-0 size-[20px]" data-node-id="I171:2757;56:1435" data-name="lucide-house">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideHouse} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:2757;56:1437">
                Home
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I171:2757;56:1438" data-name="projects">
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I171:2757;56:1439" data-name="group-label">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I171:2757;56:1439;18:455">
                  PROJECTS
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:2757;56:1441" data-name="result-analysis-portal">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I171:2757;56:1442" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:2757;56:1443">
                    Result Analysis Portal
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:2757;56:1444">
                    Westbridge Institute of Technology
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:2757;56:1445" data-name="faculty-workload-planner">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I171:2757;56:1446" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:2757;56:1447">
                    Faculty Workload Planner
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:2757;56:1448">
                    Westbridge Institute of Technology
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:2757;56:1449" data-name="library-seat-booking">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I171:2757;56:1450" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:2757;56:1451">
                    Library Seat Booking
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:2757;56:1452">
                    Northfield College
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:2757;56:1453" data-name="alumni-directory">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I171:2757;56:1454" data-name="project-and-client">
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:2757;56:1455">
                    Alumni Directory
                  </p>
                  <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:2757;56:1456">
                    Northfield College
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I171:2757;56:1457" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I171:2757;56:1458" data-name="utility-links">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:2757;56:1459" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I171:2757;56:1460" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:2757;56:1462">
                  Document library
                </p>
              </div>
              <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I171:2757;56:1463" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I171:2757;56:1464" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I171:2757;56:1466">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I171:2757;56:1467" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I171:2757;56:1468" data-name="user-block">
              <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I171:2757;56:1471" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I171:2757;56:1472">
                  Aarav Mehta
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I171:2757;56:1473">
                  Platform Admin
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I171:2757;56:1474" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="171:2758" data-name="main">
        <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-node-id="171:2759" data-name="top-bar">
          <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="I171:2759;66:1704" data-name="Top bar / Home">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I171:2759;66:1705">
              Settings
            </p>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="I171:2759;66:1706" data-name="actions">
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I171:2759;66:1707" data-name="search">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I171:2759;66:1708" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I171:2759;66:1708;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I171:2759;66:1714" data-name="lucide-search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="I171:2759;66:1717" data-name="copilot">
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I171:2759;66:1718" data-name="secondary-control">
                  <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I171:2759;66:1718;14:327" data-name="linked-button-base" />
                </div>
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="I171:2759;66:1724" data-name="copilot-content">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I171:2759;66:1725" data-name="lucide-sparkles">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I171:2759;66:1727">
                    Copilot
                  </p>
                  <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I171:2759;66:1730" data-name="notifications">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I171:2759;66:1731" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I171:2759;66:1731;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I171:2759;66:1737" data-name="lucide-inbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="171:2760" data-name="workspace-area">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px overflow-clip relative w-[1104px]" data-node-id="171:2761" data-name="Templates workspace">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="171:2882" data-name="Page heading">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)]" data-node-id="171:2903">
                Templates
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="171:2904">
                Reuse project structures, standard documents, and phase exit criteria.
              </p>
            </div>
            <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="171:2883" data-name="Template tabs">
              <UnderlineTab className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center px-[12px] relative shrink-0 w-[168px]" label="Structure templates" />
              <UnderlineTab className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center px-[12px] relative shrink-0 w-[180px]" label="Document templates" />
              <UnderlineTab className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center px-[12px] relative shrink-0 w-[182px]" label="Exit criteria defaults" state="Selected" />
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="171:2884" data-name="Exit criteria defaults">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3006" data-name="Planning · Collapsed">
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[44px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3007" data-name="Planning accordion header">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="171:3008">
                    Planning
                  </p>
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3009" data-name="Disclosure">
                    <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="171:3010" data-name="Expand phase">
                      <div className="absolute flex items-center justify-center left-[2px] size-[20px] top-[2px]" data-node-id="171:3011">
                        <div className="-rotate-90 flex-none">
                          <div className="relative size-[20px]" data-name="Chevron">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3013" data-name="Analysis · Expanded">
                <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[44px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3014" data-name="Analysis accordion header">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="171:3015">
                    Analysis
                  </p>
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3016" data-name="Disclosure">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="171:3017">
                      6 criteria
                    </p>
                    <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="171:3018" data-name="Collapse Analysis">
                      <div className="absolute left-[2px] size-[20px] top-[2px]" data-node-id="171:3019" data-name="Chevron">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron1} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3021" data-name="Analysis default criteria">
                  <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/24,24px)] pr-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3022" data-name="Stakeholders identified">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="171:3023">
                      Stakeholders identified
                    </p>
                    <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3024" data-name="Criterion tags">
                      <CriterionTypeChip className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="171:3032" data-name="Required tag">
                        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="171:3033">
                          Required
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/24,24px)] pr-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3034" data-name="Requirements captured with unique IDs">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="171:3035">
                      Requirements captured with unique IDs
                    </p>
                    <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3036" data-name="Criterion tags">
                      <CriterionTypeChip className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="171:3044" data-name="Required tag">
                        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="171:3045">
                          Required
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/24,24px)] pr-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3046" data-name="Requirements prioritised">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="171:3047">
                      Requirements prioritised
                    </p>
                    <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3048" data-name="Criterion tags">
                      <CriterionTypeChip className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="171:3056" data-name="Required tag">
                        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="171:3057">
                          Required
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/24,24px)] pr-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3058" data-name="Acceptance criteria defined for each requirement">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="171:3059">
                      Acceptance criteria defined for each requirement
                    </p>
                    <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3060" data-name="Criterion tags">
                      <CriterionTypeChip className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="171:3068" data-name="Required tag">
                        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="171:3069">
                          Required
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/24,24px)] pr-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3070" data-name="SRS drafted">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="171:3071">
                      SRS drafted
                    </p>
                    <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3072" data-name="Criterion tags">
                      <CriterionTypeChip className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="171:3080" data-name="Required tag">
                        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="171:3081">
                          Required
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/24,24px)] pr-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3082" data-name="SRS approved by client">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="171:3083">
                      SRS approved by client
                    </p>
                    <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3084" data-name="Criterion tags">
                      <CriterionTypeChip className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" type="Approval" />
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="171:3090" data-name="Required tag">
                        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="171:3091">
                          Required
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3092" data-name="Design · Collapsed">
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[44px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3093" data-name="Design accordion header">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="171:3094">
                    Design
                  </p>
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3095" data-name="Disclosure">
                    <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="171:3096" data-name="Expand phase">
                      <div className="absolute flex items-center justify-center left-[2px] size-[20px] top-[2px]" data-node-id="171:3097">
                        <div className="-rotate-90 flex-none">
                          <div className="relative size-[20px]" data-name="Chevron">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3099" data-name="Development · Collapsed">
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[44px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3100" data-name="Development accordion header">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="171:3101">
                    Development
                  </p>
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3102" data-name="Disclosure">
                    <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="171:3103" data-name="Expand phase">
                      <div className="absolute flex items-center justify-center left-[2px] size-[20px] top-[2px]" data-node-id="171:3104">
                        <div className="-rotate-90 flex-none">
                          <div className="relative size-[20px]" data-name="Chevron">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3106" data-name="Testing · Collapsed">
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[44px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3107" data-name="Testing accordion header">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="171:3108">
                    Testing
                  </p>
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3109" data-name="Disclosure">
                    <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="171:3110" data-name="Expand phase">
                      <div className="absolute flex items-center justify-center left-[2px] size-[20px] top-[2px]" data-node-id="171:3111">
                        <div className="-rotate-90 flex-none">
                          <div className="relative size-[20px]" data-name="Chevron">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3113" data-name="Deployment · Collapsed">
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[44px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3114" data-name="Deployment accordion header">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="171:3115">
                    Deployment
                  </p>
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3116" data-name="Disclosure">
                    <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="171:3117" data-name="Expand phase">
                      <div className="absolute flex items-center justify-center left-[2px] size-[20px] top-[2px]" data-node-id="171:3118">
                        <div className="-rotate-90 flex-none">
                          <div className="relative size-[20px]" data-name="Chevron">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="171:3120" data-name="Maintenance · Collapsed">
                <div className="content-stretch flex h-[44px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="171:3121" data-name="Maintenance accordion header">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="171:3122">
                    Maintenance
                  </p>
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="171:3123" data-name="Disclosure">
                    <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="171:3124" data-name="Expand phase">
                      <div className="absolute flex items-center justify-center left-[2px] size-[20px] top-[2px]" data-node-id="171:3125">
                        <div className="-rotate-90 flex-none">
                          <div className="relative size-[20px]" data-name="Chevron">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="171:2803" data-name="footer">
            <p className="relative shrink-0" data-node-id="171:2804">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="171:2805">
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
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/351/media_0.png]