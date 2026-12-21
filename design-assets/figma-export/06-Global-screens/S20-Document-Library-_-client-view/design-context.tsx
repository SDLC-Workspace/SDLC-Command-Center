const assetPathPrefix = "../../assets";
const imgLucideFileText = `${assetPathPrefix}/67866e9245b0a028.svg`;
const imgLucideDown = `${assetPathPrefix}/238a9965c19f59ae.svg`;
const imgLucideSearch = `${assetPathPrefix}/3fd90d7af2580f00.svg`;
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideLayoutDashboard = `${assetPathPrefix}/f27dee554a68a79b.svg`;
const imgLucideFolder = `${assetPathPrefix}/a2d459ff91582087.svg`;
const imgInProgressStatusDot = `${assetPathPrefix}/0c9d9f70aa756b9a.svg`;
const imgInReviewStatusDot = `${assetPathPrefix}/c6c2b7fe9068d650.svg`;
const imgNotStartedStatusDot = `${assetPathPrefix}/5df666c92e197bb7.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;
const imgLucideChevronRight = `${assetPathPrefix}/bdc9f6a13746aa8b.svg`;
const imgLucideSearch1 = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;

type FileThumbnailProps = {
  className?: string;
  type?: "DOCX";
};

function FileThumbnail({ className, type = "DOCX" }: FileThumbnailProps) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] content-stretch flex h-[72px] items-center justify-center relative rounded-[var(--radius\\/control,8px)] w-[96px]"} data-node-id="39:1434">
      <div className="relative shrink-0 size-[20px]" data-node-id="39:1435" data-name="lucide-file-text">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFileText} />
      </div>
    </div>
  );
}

type SelectProps = {
  className?: string;
  value?: string;
};

function Select({ className, value = "TBD" }: SelectProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border-[length:var(--border\\/width,1px)] border-[var(--color\\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\\/8,8px)] h-[var(--size\\/control,40px)] items-center px-[var(--space\\/16,16px)] py-[var(--space\\/0,0px)] relative rounded-[var(--radius\\/control,8px)] w-[400px]"} data-node-id="5:115" data-name="select">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="5:116">
        {value}
      </p>
      <div className="relative shrink-0 size-[20px]" data-node-id="5:117" data-name="lucide-down">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideDown} />
      </div>
    </div>
  );
}

type SearchProps = {
  className?: string;
  value?: string;
};

function Search({ className, value = "TBD" }: SearchProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border-[length:var(--border\\/width,1px)] border-[var(--color\\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\\/8,8px)] h-[var(--size\\/control,40px)] items-center px-[var(--space\\/16,16px)] py-[var(--space\\/0,0px)] relative rounded-[var(--radius\\/control,8px)] w-[400px]"} data-node-id="5:110" data-name="search">
      <div className="relative shrink-0 size-[20px]" data-node-id="5:111" data-name="lucide-search">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
      </div>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="5:114">
        {value}
      </p>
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

export default function S20DocumentLibraryClientView() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="144:5152" data-name="S20 Document Library / client view">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="144:5153" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I144:5153;56:1286" data-name="Sidebar / Project / 240x900">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I144:5153;56:1287" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I144:5153;56:1288" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I144:5153;56:1289">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I144:5153;56:1290">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[56px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1291" data-name="project-switcher">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I144:5153;56:1292" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I144:5153;56:1293">
                  Result Analysis Portal
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I144:5153;56:1294">
                  Westbridge Institute of Technology
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I144:5153;56:1295" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I144:5153;56:1297" data-name="project-navigation">
              <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1298" data-name="project-dashboard">
                <div className="relative shrink-0 size-[20px]" data-node-id="I144:5153;56:1298;18:316" data-name="lucide-layout-dashboard">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1298;18:321">
                  Project dashboard
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I144:5153;56:1305" data-name="project-workspace">
                <div className="relative shrink-0 size-[20px]" data-node-id="I144:5153;56:1306" data-name="lucide-folder">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFolder} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1308">
                  Project workspace
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I144:5153;56:1309" data-name="module-groups">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I144:5153;56:1310" data-name="workspace">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I144:5153;56:1311" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I144:5153;56:1311;18:455">
                    WORKSPACE
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1313" data-name="dashboard">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1313;18:361">
                    Dashboard
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I144:5153;56:1313;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1321" data-name="data-browser">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1321;18:369">
                    Data browser
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I144:5153;56:1321;18:370" data-name="in-review-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1329" data-name="student-lookup">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1329;18:361">
                    Student lookup
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I144:5153;56:1329;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I144:5153;56:1337" data-name="operations">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I144:5153;56:1338" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I144:5153;56:1338;18:455">
                    OPERATIONS
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1340" data-name="batch-fetch">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1340;18:321">
                    Batch fetch
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1350" data-name="exports">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1350;18:321">
                    Exports
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1360" data-name="master-data">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1360;18:361">
                    Master data
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I144:5153;56:1360;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1368" data-name="intelligence">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1368;18:321">
                    Intelligence
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1378" data-name="student-database">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1378;18:321">
                    Student database
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I144:5153;56:1388" data-name="administration">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I144:5153;56:1389" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I144:5153;56:1389;18:455">
                    ADMINISTRATION
                  </p>
                </div>
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1391" data-name="users">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1391;18:321">
                    Users
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I144:5153;56:1401" data-name="invitations">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1401;18:353">
                    Invitations
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I144:5153;56:1401;18:354" data-name="not-started-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotStartedStatusDot} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I144:5153;56:1409" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I144:5153;56:1410" data-name="utility-links">
              <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[8px] shrink-0 w-full" data-node-id="I144:5153;56:1411" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I144:5153;56:1412" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1414">
                  Document library
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I144:5153;56:1415" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I144:5153;56:1416" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I144:5153;56:1418">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I144:5153;56:1419" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I144:5153;56:1420" data-name="user-block">
              <div className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I144:5153;56:1421" data-name="avatar">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I144:5153;56:1421;39:1350">
                  NJ
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I144:5153;56:1423" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I144:5153;56:1424">
                  Neha Joshi
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I144:5153;56:1425">
                  Client Viewer
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I144:5153;56:1426" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="144:5154" data-name="main">
        <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-node-id="144:5155" data-name="top-bar">
          <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="I144:5155;66:1660" data-name="Top bar / Client view">
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[24px] items-center relative shrink-0" data-node-id="I144:5155;66:1661" data-name="breadcrumb">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I144:5155;66:1661;18:460">
                Result Analysis Portal
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="I144:5155;66:1661;18:461" data-name="lucide-chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I144:5155;66:1661;18:466">
                Document library
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="I144:5155;66:1669" data-name="actions">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I144:5155;66:1670">
                Client view
              </p>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I144:5155;66:1671" data-name="search">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I144:5155;66:1672" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I144:5155;66:1672;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I144:5155;66:1678" data-name="lucide-search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch1} />
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="I144:5155;66:1681" data-name="copilot">
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I144:5155;66:1682" data-name="secondary-control">
                  <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I144:5155;66:1682;14:327" data-name="linked-button-base" />
                </div>
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="I144:5155;66:1688" data-name="copilot-content">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I144:5155;66:1689" data-name="lucide-sparkles">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I144:5155;66:1691">
                    Copilot
                  </p>
                  <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I144:5155;66:1694" data-name="notifications">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I144:5155;66:1695" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I144:5155;66:1695;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I144:5155;66:1701" data-name="lucide-inbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="144:5156" data-name="workspace-area">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px overflow-clip relative w-[1104px]" data-node-id="144:5157" data-name="Document library workspace">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="144:5291" data-name="Document library header">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="144:5292">
                Document library
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] w-[min-content]" data-node-id="144:5293">
                Every document in this project.
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="144:5294" data-name="Document filters">
              <Search className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-[40px] items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" value="Search documents…" />
              <Select className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[144px]" value="All types" />
              <Select className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[144px]" value="All phases" />
              <Select className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[144px]" value="All modules" />
              <Select className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[144px]" value="All statuses" />
              <Select className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[144px]" value="All origins" />
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="144:5320" data-name="Documents table">
              <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] items-center min-h-[44px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="144:5471" data-name="Column headings">
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="144:5490" data-name="Name cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5491">
                    Name
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[98px]" data-node-id="144:5492" data-name="Type cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5493">
                    Type
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[148px]" data-node-id="144:5494" data-name="Module cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5495">
                    Module
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[146px]" data-node-id="144:5496" data-name="Phase cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5497">
                    Phase
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[108px]" data-node-id="144:5498" data-name="Version cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5499">
                    Version
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[146px]" data-node-id="144:5500" data-name="Status cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5501">
                    Status
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] items-center min-w-px overflow-clip relative" data-node-id="144:5502" data-name="Updated cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5503">
                    Updated
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="144:5504" data-name="Row divider" />
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center min-h-[64px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="144:5505" data-name="SRS — Batch fetch row">
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="144:5524" data-name="Name cell">
                  <FileThumbnail className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex h-[30px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[40px]" />
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="144:5532">
                    SRS — Batch fetch
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[98px]" data-node-id="144:5533" data-name="Type cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5534">
                    –
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[148px]" data-node-id="144:5535" data-name="Module cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="144:5536">
                    Batch fetch
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[146px]" data-node-id="144:5537" data-name="Phase cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5538">
                    –
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[108px]" data-node-id="144:5539" data-name="Version cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="144:5540">
                    v3
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[146px]" data-node-id="144:5541" data-name="Status cell">
                  <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[12px] shrink-0" data-node-id="144:5542" data-name="Approved chip">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="144:5543">
                      Approved
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] items-center min-w-px overflow-clip relative" data-node-id="144:5544" data-name="Updated cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5545">
                    –
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="144:5546" data-name="Row divider" />
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center min-h-[64px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="144:5547" data-name="Design document row">
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="144:5566" data-name="Name cell">
                  <FileThumbnail className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex h-[30px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[40px]" />
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="144:5574">
                    Design document
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[98px]" data-node-id="144:5575" data-name="Type cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5576">
                    –
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[148px]" data-node-id="144:5577" data-name="Module cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="144:5578">
                    Batch fetch
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[146px]" data-node-id="144:5579" data-name="Phase cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5580">
                    –
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[108px]" data-node-id="144:5581" data-name="Version cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="144:5582">
                    v2
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[146px]" data-node-id="144:5583" data-name="Status cell">
                  <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[12px] shrink-0" data-node-id="144:5584" data-name="Approved chip">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="144:5585">
                      Approved
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] items-center min-w-px overflow-clip relative" data-node-id="144:5586" data-name="Updated cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5587">
                    –
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="144:5588" data-name="Row divider" />
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center min-h-[64px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="144:5589" data-name="Master SRS row">
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="144:5608" data-name="Name cell">
                  <FileThumbnail className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex h-[30px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[40px]" />
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="144:5616">
                    Master SRS
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[98px]" data-node-id="144:5617" data-name="Type cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5618">
                    –
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[148px]" data-node-id="144:5619" data-name="Module cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="144:5620">
                    Project
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[146px]" data-node-id="144:5621" data-name="Phase cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5622">
                    –
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[108px]" data-node-id="144:5623" data-name="Version cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="144:5624">
                    v3
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[146px]" data-node-id="144:5625" data-name="Status cell">
                  <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[12px] shrink-0" data-node-id="144:5626" data-name="Approved chip">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="144:5627">
                      Approved
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] items-center min-w-px overflow-clip relative" data-node-id="144:5628" data-name="Updated cell">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="144:5629">
                    –
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="144:5630" data-name="Row divider" />
              <div className="bg-[var(--color\/page,white)] content-stretch flex h-[56px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="144:5631" data-name="Document count and pagination">
                <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="I144:5631;36:1524" data-name="footer-count">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I144:5631;36:1525">
                    3 documents
                  </p>
                </div>
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I144:5631;36:1526" data-name="load-more">
                  <div className="absolute bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I144:5631;36:1526;14:353" data-name="linked-button-base" />
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I144:5631;36:1526;14:355" data-name="button-content">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/disabled,#8a8a8a)] whitespace-nowrap" data-node-id="I144:5631;36:1526;14:359">
                      Load more
                    </p>
                  </div>
                </div>
                <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="I144:5631;36:1534" data-name="footer-balance" />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="144:5164" data-name="footer">
            <p className="relative shrink-0" data-node-id="144:5165">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="144:5166">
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
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/312/media_0.png]