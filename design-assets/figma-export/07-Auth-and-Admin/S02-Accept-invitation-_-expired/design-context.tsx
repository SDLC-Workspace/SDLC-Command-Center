const assetPathPrefix = "../../assets";
const imgLucideUser = `${assetPathPrefix}/63f0adaec6f83247.svg`;
const imgLucideTriangleAlert = `${assetPathPrefix}/c94d3906a0d162d8.svg`;

type RoleChipProps = {
  className?: string;
  role?: "Client Approver";
};

function RoleChip({ className, role = "Client Approver" }: RoleChipProps) {
  return (
    <div className={className || "bg-[var(--color\\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} data-node-id="14:131">
      <div className="relative shrink-0 size-[16px]" data-node-id="14:132" data-name="lucide-user">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:135">
        Client Approver
      </p>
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
  tone?: "Warning";
};

function Banner({ className, message = "TBD", showAction = true, tone = "Warning" }: BannerProps) {
  return (
    <div className={className || "bg-[var(--color\\/warning-tint,#fbf1e2)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/16,16px)] items-center p-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/card,12px)] w-[1296px]"} data-node-id="36:2174">
      <div className="relative shrink-0 size-[20px]" data-node-id="36:2175" data-name="lucide-triangle-alert">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideTriangleAlert} />
      </div>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/warning-text,#8f5a12)]" data-node-id="36:2179">
        {message}
      </p>
      {showAction && <ButtonGhost className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/page,white)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center justify-center p-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0" />}
    </div>
  );
}

export default function S02AcceptInvitationExpired() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="151:5920" data-name="S02 Accept invitation / expired">
      <div className="[word-break:break-word] bg-[var(--color\/page,white)] content-stretch flex flex-col h-full items-start justify-center overflow-clip px-[72px] relative shrink-0 w-[720px]" data-node-id="151:5921" data-name="Brand and introduction">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:5922" data-name="Sign-in introduction">
          <p className="font-['Newsreader:SemiBold'] font-semibold leading-[72px] relative shrink-0 text-[64px] text-[color:var(--color\/ink,black)] w-full" data-node-id="151:5923">
            Every phase, in plain sight.
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[24px] max-w-[448px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="151:5924">
            Follow progress, approvals and risks across every phase of your project.
          </p>
        </div>
        <p className="absolute font-['Newsreader:SemiBold'] font-semibold leading-[32px] left-[72px] text-[24px] text-[color:var(--color\/success,#5a8a6e)] top-[48px] whitespace-nowrap" data-node-id="151:5925">
          SDLC Command Center
        </p>
      </div>
      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex flex-col h-full items-center justify-center overflow-clip relative shrink-0 w-[720px]" data-node-id="151:5926" data-name="Authentication section">
        <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[32px] relative rounded-[16px] shrink-0 w-[440px]" data-node-id="151:5927" data-name="Accept invitation card">
          <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="151:5928">{`You've been invited.`}</p>
          <Banner className="bg-[var(--color\/warning-tint,#fbf1e2)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" message="This invitation has expired. Ask Meera Iyer to send a new one." showAction={false} />
          <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shrink-0 w-full" data-node-id="151:5964" data-name="Invitation details">
            <div className="content-stretch flex gap-[12px] items-center min-h-[38px] overflow-clip px-[12px] py-[8px] relative shrink-0 w-full" data-node-id="151:5965" data-name="Project detail">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[90px]" data-node-id="151:5966" data-name="Project label">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5967">
                  Project
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="151:5968">
                Result Analysis Portal
              </p>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="151:5969" data-name="Detail divider" />
            <div className="content-stretch flex gap-[12px] items-center min-h-[38px] overflow-clip px-[12px] py-[8px] relative shrink-0 w-full" data-node-id="151:5970" data-name="Role detail">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[90px]" data-node-id="151:5971" data-name="Role label">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5972">
                  Role
                </p>
              </div>
              <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="151:5982" data-name="Detail divider" />
            <div className="content-stretch flex gap-[12px] items-center min-h-[38px] overflow-clip px-[12px] py-[8px] relative shrink-0 w-full" data-node-id="151:5983" data-name="Invited by detail">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[90px]" data-node-id="151:5984" data-name="Invited by label">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5985">
                  Invited by
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="151:5986">
                Meera Iyer
              </p>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="151:5987" data-name="Detail divider" />
            <div className="content-stretch flex gap-[12px] items-center min-h-[38px] overflow-clip px-[12px] py-[8px] relative shrink-0 w-full" data-node-id="151:5988" data-name="Expires detail">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[90px]" data-node-id="151:5989" data-name="Expires label">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5990">
                  Expires
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="151:5991">
                Dec 15
              </p>
            </div>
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
These styles are contained in the design: display: Font(family: "Newsreader", style: SemiBold, size: 64, weight: 600, lineHeight: 72, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/318/media_0.png]