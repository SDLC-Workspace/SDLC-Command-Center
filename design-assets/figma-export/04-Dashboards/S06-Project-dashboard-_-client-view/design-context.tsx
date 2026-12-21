const assetPathPrefix = "../../assets";
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideLayoutDashboard = `${assetPathPrefix}/f27dee554a68a79b.svg`;
const imgLucideFolder = `${assetPathPrefix}/a2d459ff91582087.svg`;
const imgInProgressStatusDot = `${assetPathPrefix}/0c9d9f70aa756b9a.svg`;
const imgInReviewStatusDot = `${assetPathPrefix}/c6c2b7fe9068d650.svg`;
const imgCompletedStatusDot = `${assetPathPrefix}/92cea740f621f501.svg`;
const imgNotStartedStatusDot = `${assetPathPrefix}/5df666c92e197bb7.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgStatusIconCompleted = `${assetPathPrefix}/986356f30e979dd6.svg`;
const imgStatusIconInProgress = `${assetPathPrefix}/626fa51673b24a99.svg`;
const imgStatusIconInReview = `${assetPathPrefix}/0756988295630c9c.svg`;
const imgStatusIconNotStarted = `${assetPathPrefix}/7581c067d16cdd1d.svg`;
const imgStatusIconDelayed = `${assetPathPrefix}/5a6ccade3ade8643.svg`;
const imgStatusIconBlocked = `${assetPathPrefix}/891ca594a3e4e179.svg`;
const imgLucideUser = `${assetPathPrefix}/b280814922e67d6e.svg`;

function AiLabel({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[6px]"} data-node-id="14:200" data-name="ai-label">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:201">
        AI
      </p>
    </div>
  );
}

type CountBadgeProps = {
  className?: string;
  count?: string;
  tone?: "Alert";
};

function CountBadge({ className, count = "1", tone = "Alert" }: CountBadgeProps) {
  return (
    <div className={className || "bg-[var(--color\\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\\/chip,999px)] size-[20px]"} data-node-id="14:192">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="14:193">
        {count}
      </p>
    </div>
  );
}

export default function S06ProjectDashboardClientView() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="81:1472" data-name="S06 Project dashboard / client view">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="81:1473" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I81:1473;56:1286" data-name="Sidebar / Project / 240x900">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1473;56:1287" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1473;56:1288" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I81:1473;56:1289">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I81:1473;56:1290">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[56px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1291" data-name="project-switcher">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I81:1473;56:1292" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I81:1473;56:1293">
                  Result Analysis Portal
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I81:1473;56:1294">
                  Westbridge Institute of Technology
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I81:1473;56:1295" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1473;56:1297" data-name="project-navigation">
              <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1298" data-name="project-dashboard">
                <div className="relative shrink-0 size-[20px]" data-node-id="I81:1473;56:1298;18:330" data-name="lucide-layout-dashboard">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1298;18:335">
                  Project dashboard
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I81:1473;56:1305" data-name="project-workspace">
                <div className="relative shrink-0 size-[20px]" data-node-id="I81:1473;56:1306" data-name="lucide-folder">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFolder} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1308">
                  Project workspace
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1473;56:1309" data-name="module-groups">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1473;56:1310" data-name="workspace">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I81:1473;56:1311" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I81:1473;56:1311;18:455">
                    WORKSPACE
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1313" data-name="dashboard">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1313;18:361">
                    Dashboard
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I81:1473;56:1313;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1321" data-name="data-browser">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1321;18:369">
                    Data browser
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I81:1473;56:1321;18:370" data-name="in-review-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1329" data-name="student-lookup">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1329;18:361">
                    Student lookup
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I81:1473;56:1329;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1473;56:1337" data-name="operations">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I81:1473;56:1338" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I81:1473;56:1338;18:455">
                    OPERATIONS
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1340" data-name="batch-fetch">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1340;18:343">
                    Batch fetch
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I81:1473;56:1340;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1350" data-name="exports">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1350;18:343">
                    Exports
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I81:1473;56:1350;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1360" data-name="master-data">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1360;18:361">
                    Master data
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I81:1473;56:1360;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1368" data-name="intelligence">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1368;18:343">
                    Intelligence
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I81:1473;56:1368;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1378" data-name="student-database">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1378;18:343">
                    Student database
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I81:1473;56:1378;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1473;56:1388" data-name="administration">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I81:1473;56:1389" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I81:1473;56:1389;18:455">
                    ADMINISTRATION
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1391" data-name="users">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1391;18:343">
                    Users
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I81:1473;56:1391;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I81:1473;56:1401" data-name="invitations">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1401;18:353">
                    Invitations
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I81:1473;56:1401;18:354" data-name="not-started-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotStartedStatusDot} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1473;56:1409" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1473;56:1410" data-name="utility-links">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I81:1473;56:1411" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I81:1473;56:1412" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1414">
                  Document library
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I81:1473;56:1415" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I81:1473;56:1416" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1473;56:1418">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I81:1473;56:1419" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I81:1473;56:1420" data-name="user-block">
              <div className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I81:1473;56:1421" data-name="avatar">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I81:1473;56:1421;39:1350">
                  NJ
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I81:1473;56:1423" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I81:1473;56:1424">
                  Neha Joshi
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I81:1473;56:1425">
                  Client Viewer
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I81:1473;56:1426" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="81:1474" data-name="main">
        <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-node-id="81:1475" data-name="top-bar">
          <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="I81:1475;66:1660" data-name="Top bar / Client view">
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[24px] items-center relative shrink-0" data-node-id="I81:1475;66:1661" data-name="breadcrumb">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I81:1475;66:1661;18:460">
                Result Analysis Portal
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="I81:1475;66:1669" data-name="actions">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1475;66:1670">
                Client view
              </p>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I81:1475;66:1671" data-name="search">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I81:1475;66:1672" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I81:1475;66:1672;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I81:1475;66:1678" data-name="lucide-search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="I81:1475;66:1681" data-name="copilot">
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I81:1475;66:1682" data-name="secondary-control">
                  <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I81:1475;66:1682;14:327" data-name="linked-button-base" />
                </div>
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="I81:1475;66:1688" data-name="copilot-content">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I81:1475;66:1689" data-name="lucide-sparkles">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I81:1475;66:1691">
                    Copilot
                  </p>
                  <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I81:1475;66:1694" data-name="notifications">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I81:1475;66:1695" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I81:1475;66:1695;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I81:1475;66:1701" data-name="lucide-inbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="81:1476" data-name="workspace-area">
          <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1477" data-name="Project dashboard">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="81:1478" data-name="Project header">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="81:1479" data-name="Project title and client">
                <p className="font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)]" data-node-id="81:1480">
                  Result Analysis Portal
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="81:1481">
                  Westbridge Institute of Technology · 10 modules · 3 categories
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-end overflow-clip relative shrink-0" data-node-id="81:1482" data-name="Project actions">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1484">
                  52% overall
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1485" data-name="Project metrics">
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/8,8px)] h-[120px] items-start justify-between min-w-px p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="81:1486" data-name="Overall progress">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1486;34:609" data-name="label-and-icon">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I81:1486;34:610">
                    Overall progress
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1486;34:611" data-name="stat-figure">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[32px] not-italic relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I81:1486;34:612">
                    52%
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[20px] items-center justify-center relative shrink-0 w-full" data-node-id="I81:1486;34:614" data-name="progress-bar">
                  <div className="flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I81:1486;34:614;18:229" style={{ backgroundImage: "linear-gradient(90deg, var(--color\\/success,rgb(90, 138, 110)) 0%, var(--color\\/success,rgb(90, 138, 110)) 52%, var(--color\\/border,rgb(230, 230, 230)) 52%, var(--color\\/border,rgb(230, 230, 230)) 100%)" }} data-name="track" />
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/8,8px)] h-[120px] items-start justify-between min-w-px p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="81:1487" data-name="Modules at risk">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1487;34:592" data-name="label-and-icon">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I81:1487;34:593">
                    Modules at risk
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1487;34:594" data-name="stat-figure">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[32px] not-italic relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I81:1487;34:595">
                    2
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/8,8px)] h-[120px] items-start justify-between min-w-px p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="81:1488" data-name="Approvals waiting">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1488;34:592" data-name="label-and-icon">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I81:1488;34:593">
                    Approvals waiting
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I81:1488;34:594" data-name="stat-figure">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[32px] not-italic relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I81:1488;34:595">
                    2
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1490" data-name="Dashboard columns">
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[728px]" data-node-id="81:1491" data-name="Modules by phase">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1492">
                  Modules by phase
                </p>
                <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1493" data-name="Phase grid">
                  <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="81:1494" data-name="Column headings">
                    <div className="content-stretch flex h-[32px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1495" data-name="Module column">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1496">
                        MODULE
                      </p>
                    </div>
                    <div className="content-stretch flex h-[32px] items-center justify-center overflow-clip relative shrink-0 w-[68px]" data-node-id="81:1497" data-name="Plan column">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1498">
                        PLAN
                      </p>
                    </div>
                    <div className="content-stretch flex h-[32px] items-center justify-center overflow-clip relative shrink-0 w-[68px]" data-node-id="81:1499" data-name="Analysis column">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1500">
                        ANALYSIS
                      </p>
                    </div>
                    <div className="content-stretch flex h-[32px] items-center justify-center overflow-clip relative shrink-0 w-[68px]" data-node-id="81:1501" data-name="Design column">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1502">
                        DESIGN
                      </p>
                    </div>
                    <div className="content-stretch flex h-[32px] items-center justify-center overflow-clip relative shrink-0 w-[68px]" data-node-id="81:1503" data-name="Dev column">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1504">
                        DEV
                      </p>
                    </div>
                    <div className="content-stretch flex h-[32px] items-center justify-center overflow-clip relative shrink-0 w-[68px]" data-node-id="81:1505" data-name="Test column">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1506">
                        TEST
                      </p>
                    </div>
                    <div className="content-stretch flex h-[32px] items-center justify-center overflow-clip relative shrink-0 w-[68px]" data-node-id="81:1507" data-name="Deploy column">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1508">
                        DEPLOY
                      </p>
                    </div>
                    <div className="content-stretch flex h-[32px] items-center justify-center overflow-clip relative shrink-0 w-[68px]" data-node-id="81:1509" data-name="Maint column">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1510">
                        MAINT
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[24px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="81:1511" data-name="WORKSPACE">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1512">
                      WORKSPACE
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1513" data-name="Dashboard">
                    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1514" data-name="Dashboard overview">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1515" data-annotations="Click opens the Dashboard module overview.">
                        Dashboard
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1516" data-annotations="Click opens Dashboard → Planning. Completed · 100%." data-name="Dashboard · Planning">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1516;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1516;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1517" data-annotations="Click opens Dashboard → Analysis. Completed · 100%." data-name="Dashboard · Analysis">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1517;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1517;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1518" data-annotations="Click opens Dashboard → Design. Completed · 100%." data-name="Dashboard · Design">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1518;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1518;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1519" data-annotations="Click opens Dashboard → Development. Completed · 100%." data-name="Dashboard · Development">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1519;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1519;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1520" data-annotations="Click opens Dashboard → Testing. Completed · 100%." data-name="Dashboard · Testing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1520;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1520;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1521" data-annotations="Click opens Dashboard → Deployment. Completed · 100%." data-name="Dashboard · Deployment">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1521;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1521;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1522" data-annotations="Click opens Dashboard → Maintenance. In progress · Live." data-name="Dashboard · Maintenance">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1522;18:1039" data-name="status-icon-in-progress">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconInProgress} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1522;18:1042">
                        Live
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1523" data-name="Data browser">
                    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1524" data-name="Data browser overview">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1525" data-annotations="Click opens the Data browser module overview.">
                        Data browser
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1526" data-annotations="Click opens Data browser → Planning. Completed · 100%." data-name="Data browser · Planning">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1526;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1526;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1527" data-annotations="Click opens Data browser → Analysis. Completed · 100%." data-name="Data browser · Analysis">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1527;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1527;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1528" data-annotations="Click opens Data browser → Design. Completed · 100%." data-name="Data browser · Design">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1528;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1528;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1529" data-annotations="Click opens Data browser → Development. Completed · 100%." data-name="Data browser · Development">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1529;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1529;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1530" data-annotations="Click opens Data browser → Testing. In review · 90%." data-name="Data browser · Testing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1530;18:1044" data-name="status-icon-in-review">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconInReview} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1530;18:1046">
                        90%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1531" data-annotations="Click opens Data browser → Deployment. Not started." data-name="Data browser · Deployment">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1531;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1531;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1532" data-annotations="Click opens Data browser → Maintenance. Not started." data-name="Data browser · Maintenance">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1532;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1532;18:1037">
                        –
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1533" data-name="Student lookup">
                    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1534" data-name="Student lookup overview">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1535" data-annotations="Click opens the Student lookup module overview.">
                        Student lookup
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1536" data-annotations="Click opens Student lookup → Planning. Completed · 100%." data-name="Student lookup · Planning">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1536;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1536;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1537" data-annotations="Click opens Student lookup → Analysis. Completed · 100%." data-name="Student lookup · Analysis">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1537;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1537;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1538" data-annotations="Click opens Student lookup → Design. Completed · 100%." data-name="Student lookup · Design">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1538;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1538;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1539" data-annotations="Click opens Student lookup → Development. In progress · 55%." data-name="Student lookup · Development">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1539;18:1039" data-name="status-icon-in-progress">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconInProgress} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1539;18:1042">
                        55%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1540" data-annotations="Click opens Student lookup → Testing. Not started." data-name="Student lookup · Testing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1540;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1540;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1541" data-annotations="Click opens Student lookup → Deployment. Not started." data-name="Student lookup · Deployment">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1541;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1541;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1542" data-annotations="Click opens Student lookup → Maintenance. Not started." data-name="Student lookup · Maintenance">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1542;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1542;18:1037">
                        –
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[24px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="81:1543" data-name="OPERATIONS">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1544">
                      OPERATIONS
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1545" data-name="Batch fetch">
                    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1546" data-name="Batch fetch overview">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1547" data-annotations="Click opens the Batch fetch module overview.">
                        Batch fetch
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1548" data-annotations="Click opens Batch fetch → Planning. Completed · 100%." data-name="Batch fetch · Planning">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1548;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1548;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1549" data-annotations="Click opens Batch fetch → Analysis. Completed · 100%." data-name="Batch fetch · Analysis">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1549;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1549;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1550" data-annotations="Click opens Batch fetch → Design. Completed · 100%." data-name="Batch fetch · Design">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1550;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1550;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1551" data-annotations="Click opens Batch fetch → Development. In progress · 62%." data-name="Batch fetch · Development">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1551;18:1039" data-name="status-icon-in-progress">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconInProgress} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1551;18:1042">
                        62%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1552" data-annotations="Click opens Batch fetch → Testing. Not started." data-name="Batch fetch · Testing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1552;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1552;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1553" data-annotations="Click opens Batch fetch → Deployment. Not started." data-name="Batch fetch · Deployment">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1553;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1553;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1554" data-annotations="Click opens Batch fetch → Maintenance. Not started." data-name="Batch fetch · Maintenance">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1554;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1554;18:1037">
                        –
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1555" data-name="Exports">
                    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1556" data-name="Exports overview">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1557" data-annotations="Click opens the Exports module overview.">
                        Exports
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1558" data-annotations="Click opens Exports → Planning. Completed · 100%." data-name="Exports · Planning">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1558;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1558;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1559" data-annotations="Click opens Exports → Analysis. Completed · 100%." data-name="Exports · Analysis">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1559;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1559;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1560" data-annotations="Click opens Exports → Design. In review; approval invalidated · 80%." data-name="Exports · Design">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1560;18:1044" data-name="status-icon-in-review">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconInReview} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1560;18:1046">
                        80%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1561" data-annotations="Click opens Exports → Development. Not started." data-name="Exports · Development">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1561;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1561;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1562" data-annotations="Click opens Exports → Testing. Not started." data-name="Exports · Testing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1562;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1562;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1563" data-annotations="Click opens Exports → Deployment. Not started." data-name="Exports · Deployment">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1563;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1563;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1564" data-annotations="Click opens Exports → Maintenance. Not started." data-name="Exports · Maintenance">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1564;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1564;18:1037">
                        –
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1565" data-name="Master data">
                    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1566" data-name="Master data overview">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1567" data-annotations="Click opens the Master data module overview.">
                        Master data
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1568" data-annotations="Click opens Master data → Planning. Completed · 100%." data-name="Master data · Planning">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1568;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1568;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1569" data-annotations="Click opens Master data → Analysis. In progress · 70%." data-name="Master data · Analysis">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1569;18:1039" data-name="status-icon-in-progress">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconInProgress} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1569;18:1042">
                        70%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1570" data-annotations="Click opens Master data → Design. Not started." data-name="Master data · Design">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1570;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1570;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1571" data-annotations="Click opens Master data → Development. Not started." data-name="Master data · Development">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1571;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1571;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1572" data-annotations="Click opens Master data → Testing. Not started." data-name="Master data · Testing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1572;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1572;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1573" data-annotations="Click opens Master data → Deployment. Not started." data-name="Master data · Deployment">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1573;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1573;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1574" data-annotations="Click opens Master data → Maintenance. Not started." data-name="Master data · Maintenance">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1574;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1574;18:1037">
                        –
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1575" data-name="Intelligence">
                    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1576" data-name="Intelligence overview">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1577" data-annotations="Click opens the Intelligence module overview.">
                        Intelligence
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1578" data-annotations="Click opens Intelligence → Planning. Completed · 100%." data-name="Intelligence · Planning">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1578;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1578;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1579" data-annotations="Click opens Intelligence → Analysis. In progress; delayed · 30%." data-name="Intelligence · Analysis">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1579;18:1057" data-name="status-icon-delayed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconDelayed} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1579;18:1060">
                        30%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1580" data-annotations="Click opens Intelligence → Design. Not started." data-name="Intelligence · Design">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1580;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1580;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1581" data-annotations="Click opens Intelligence → Development. Not started." data-name="Intelligence · Development">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1581;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1581;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1582" data-annotations="Click opens Intelligence → Testing. Not started." data-name="Intelligence · Testing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1582;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1582;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1583" data-annotations="Click opens Intelligence → Deployment. Not started." data-name="Intelligence · Deployment">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1583;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1583;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1584" data-annotations="Click opens Intelligence → Maintenance. Not started." data-name="Intelligence · Maintenance">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1584;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1584;18:1037">
                        –
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1585" data-name="Student database">
                    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1586" data-name="Student database overview">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1587" data-annotations="Click opens the Student database module overview.">
                        Student database
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1588" data-annotations="Click opens Student database → Planning. Completed · 100%." data-name="Student database · Planning">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1588;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1588;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1589" data-annotations="Click opens Student database → Analysis. Completed · 100%." data-name="Student database · Analysis">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1589;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1589;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1590" data-annotations="Click opens Student database → Design. Completed · 100%." data-name="Student database · Design">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1590;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1590;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1591" data-annotations="Click opens Student database → Development. Blocked · 35%." data-name="Student database · Development">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1591;18:1048" data-name="status-icon-blocked">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconBlocked} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1591;18:1050">
                        35%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1592" data-annotations="Click opens Student database → Testing. Not started." data-name="Student database · Testing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1592;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1592;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1593" data-annotations="Click opens Student database → Deployment. Not started." data-name="Student database · Deployment">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1593;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1593;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1594" data-annotations="Click opens Student database → Maintenance. Not started." data-name="Student database · Maintenance">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1594;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1594;18:1037">
                        –
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[24px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="81:1595" data-name="ADMINISTRATION">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1596">
                      ADMINISTRATION
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1597" data-name="Users">
                    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1598" data-name="Users overview">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1599" data-annotations="Click opens the Users module overview.">
                        Users
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1600" data-annotations="Click opens Users → Planning. Completed · 100%." data-name="Users · Planning">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1600;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1600;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1601" data-annotations="Click opens Users → Analysis. Completed · 100%." data-name="Users · Analysis">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1601;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1601;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1602" data-annotations="Click opens Users → Design. Completed · 100%." data-name="Users · Design">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1602;18:1052" data-name="status-icon-completed">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1602;18:1055">
                        100%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1603" data-annotations="Click opens Users → Development. In progress · 80%." data-name="Users · Development">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1603;18:1039" data-name="status-icon-in-progress">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconInProgress} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1603;18:1042">
                        80%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1604" data-annotations="Click opens Users → Testing. In progress · 20%." data-name="Users · Testing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1604;18:1039" data-name="status-icon-in-progress">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconInProgress} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1604;18:1042">
                        20%
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1605" data-annotations="Click opens Users → Deployment. Not started." data-name="Users · Deployment">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1605;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1605;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1606" data-annotations="Click opens Users → Maintenance. Not started." data-name="Users · Maintenance">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1606;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1606;18:1037">
                        –
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1607" data-name="Invitations">
                    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[var(--space\/8,8px)] relative shrink-0 w-[192px]" data-node-id="81:1608" data-name="Invitations overview">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1609" data-annotations="Click opens the Invitations module overview.">
                        Invitations
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1610" data-annotations="Click opens Invitations → Planning. Not started." data-name="Invitations · Planning">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1610;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1610;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1611" data-annotations="Click opens Invitations → Analysis. Not started." data-name="Invitations · Analysis">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1611;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1611;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1612" data-annotations="Click opens Invitations → Design. Not started." data-name="Invitations · Design">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1612;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1612;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1613" data-annotations="Click opens Invitations → Development. Not started." data-name="Invitations · Development">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1613;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1613;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1614" data-annotations="Click opens Invitations → Testing. Not started." data-name="Invitations · Testing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1614;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1614;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1615" data-annotations="Click opens Invitations → Deployment. Not started." data-name="Invitations · Deployment">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1615;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1615;18:1037">
                        –
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[68px]" data-node-id="81:1616" data-annotations="Click opens Invitations → Maintenance. Not started." data-name="Invitations · Maintenance">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I81:1616;18:1035" data-name="status-icon-not-started">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1616;18:1037">
                        –
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="81:1617" data-name="Status legend">
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="81:1618" data-name="Completed">
                    <div className="relative shrink-0 size-[16px]" data-node-id="81:1619" data-name="status-icon-completed">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconCompleted} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1622">
                      Completed
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="81:1623" data-name="In progress">
                    <div className="relative shrink-0 size-[16px]" data-node-id="81:1624" data-name="status-icon-in-progress">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconInProgress} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1627">
                      In progress
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="81:1628" data-name="In review">
                    <div className="relative shrink-0 size-[16px]" data-node-id="81:1629" data-name="status-icon-in-review">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconInReview} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1631">
                      In review
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="81:1632" data-name="Blocked">
                    <div className="relative shrink-0 size-[16px]" data-node-id="81:1633" data-name="status-icon-blocked">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconBlocked} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1635">
                      Blocked
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="81:1636" data-name="Not started">
                    <div className="relative shrink-0 size-[16px]" data-node-id="81:1637" data-name="status-icon-not-started">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconNotStarted} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1639">
                      Not started
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="81:1640" data-name="Delayed">
                    <div className="relative shrink-0 size-[16px]" data-node-id="81:1641" data-name="status-icon-delayed">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusIconDelayed} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="81:1644">
                      Delayed
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-pre" data-node-id="81:1645">{`Exports Design: approval invalidated.  ·  Intelligence Analysis: in progress, delayed.`}</p>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-[352px]" data-node-id="81:1646" data-name="Side column · Client view">
                <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1669" data-name="Upcoming deadlines">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1670">
                    Upcoming deadlines
                  </p>
                  <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1671" data-name="Deadline rows">
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1672" data-name="UAT sign-off">
                      <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[64px]" data-node-id="I81:1672;34:1357" data-name="deadline-date-block">
                        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I81:1672;34:1358">
                          Dec 10
                        </p>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px not-italic overflow-clip relative" data-node-id="I81:1672;34:1359" data-name="deadline-details">
                        <p className="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I81:1672;34:1360">
                          UAT sign-off
                        </p>
                        <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I81:1672;34:1361">
                          Data browser
                        </p>
                      </div>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1673" data-name="Analysis complete">
                      <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[64px]" data-node-id="I81:1673;34:1357" data-name="deadline-date-block">
                        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I81:1673;34:1358">
                          Dec 12
                        </p>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px not-italic overflow-clip relative" data-node-id="I81:1673;34:1359" data-name="deadline-details">
                        <p className="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I81:1673;34:1360">
                          Analysis complete
                        </p>
                        <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I81:1673;34:1361">
                          Master data
                        </p>
                      </div>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1674" data-name="Design re-approval">
                      <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[64px]" data-node-id="I81:1674;34:1357" data-name="deadline-date-block">
                        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I81:1674;34:1358">
                          Dec 15
                        </p>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px not-italic overflow-clip relative" data-node-id="I81:1674;34:1359" data-name="deadline-details">
                        <p className="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I81:1674;34:1360">
                          Design re-approval
                        </p>
                        <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I81:1674;34:1361">
                          Exports
                        </p>
                      </div>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1675" data-name="Development complete">
                      <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[64px]" data-node-id="I81:1675;34:1357" data-name="deadline-date-block">
                        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I81:1675;34:1358">
                          Dec 18
                        </p>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px not-italic overflow-clip relative" data-node-id="I81:1675;34:1359" data-name="deadline-details">
                        <p className="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I81:1675;34:1360">
                          Development complete
                        </p>
                        <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I81:1675;34:1361">
                          Batch fetch
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1676" data-name="Recent activity">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="81:1677">
                    Recent activity
                  </p>
                  <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="81:1678" data-name="Activity rows">
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1679" data-name="Rohan Das completed 'Retry logic design review' in Batch fetch">
                      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I81:1679;34:1329" data-name="avatar">
                        <div className="relative shrink-0 size-[20px]" data-node-id="I81:1679;34:1330" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1679;34:1333">{`Rohan Das completed "Retry logic design review" in Batch fetch`}</p>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1679;34:1334">
                        2 hours ago
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1680" data-name="Meera Iyer edited SRS v3 for Exports">
                      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I81:1680;34:1329" data-name="avatar">
                        <div className="relative shrink-0 size-[20px]" data-node-id="I81:1680;34:1330" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1680;34:1333">
                        Meera Iyer edited SRS v3 for Exports
                      </p>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1680;34:1334">
                        2 days ago
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1681" data-name="Approval for the Exports design was invalidated (system)">
                      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I81:1681;34:1329" data-name="avatar">
                        <div className="relative shrink-0 size-[20px]" data-node-id="I81:1681;34:1330" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1681;34:1333">
                        Approval for the Exports design was invalidated (system)
                      </p>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1681;34:1334">
                        2 days ago
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1682" data-name="Sana Khan logged DEF-04 in Data browser">
                      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I81:1682;34:1329" data-name="avatar">
                        <div className="relative shrink-0 size-[20px]" data-node-id="I81:1682;34:1330" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1682;34:1333">
                        Sana Khan logged DEF-04 in Data browser
                      </p>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1682;34:1334">
                        Dec 5
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="81:1683" data-name="Prof. Anil Kulkarni commented on SRS v1 for Master data">
                      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I81:1683;34:1329" data-name="avatar">
                        <div className="relative shrink-0 size-[20px]" data-node-id="I81:1683;34:1330" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I81:1683;34:1333">
                        Prof. Anil Kulkarni commented on SRS v1 for Master data
                      </p>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I81:1683;34:1334">
                        Dec 3
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="81:1684" data-name="footer">
            <p className="relative shrink-0" data-node-id="81:1685">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="81:1686">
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
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/240/media_0.png]