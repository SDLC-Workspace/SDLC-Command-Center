const assetPathPrefix = "../../assets";
const imgLucideInfo = `${assetPathPrefix}/164baa11b33e811e.svg`;
const imgLucideTriangleAlert = `${assetPathPrefix}/c94d3906a0d162d8.svg`;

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
  tone?: "Info" | "Warning";
};

function Banner({ className, message = "TBD", showAction = true, tone = "Info" }: BannerProps) {
  const isInfo = tone === "Info";
  const isWarning = tone === "Warning";
  return (
    <div className={className || `${String.raw`border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] w-[1296px] `}${isWarning ? String.raw`bg-[var(--color\/warning-tint,#fbf1e2)]` : String.raw`bg-[var(--color\/section,#f7f7f7)]`}`} id={isWarning ? "node-36_2174" : "node-36_2167"}>
      {isInfo && (
        <>
          <div className="relative shrink-0 size-[20px]" data-node-id="36:2168" data-name="lucide-info">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInfo} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="36:2171">
            {message}
          </p>
        </>
      )}
      {isInfo && showAction && <ButtonGhost className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/page,white)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center justify-center p-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0" />}
      {isWarning && (
        <>
          <div className="relative shrink-0 size-[20px]" data-node-id="36:2175" data-name="lucide-triangle-alert">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideTriangleAlert} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/warning-text,#8f5a12)]" data-node-id="36:2179">
            {message}
          </p>
        </>
      )}
      {isWarning && showAction && <ButtonGhost className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/page,white)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center justify-center p-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0" />}
    </div>
  );
}

type S10ApprovalBannerProps = {
  className?: string;
  approval?: "None" | "Pending" | "Invalidated";
};

export default function S10ApprovalBanner({ className, approval = "None" }: S10ApprovalBannerProps) {
  const isInvalidated = approval === "Invalidated";
  const isPendingOrInvalidated = ["Pending", "Invalidated"].includes(approval);
  return (
    <div className={className || `relative w-[1104px] ${isPendingOrInvalidated ? String.raw`content-stretch flex flex-col items-start pb-[var(--space\/16,16px)]` : "h-px"}`} id={isInvalidated ? "node-96_3587" : approval === "Pending" ? "node-96_3579" : "node-96_3578"}>
      {isPendingOrInvalidated && <Banner className={`${String.raw`border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full `}${isInvalidated ? String.raw`bg-[var(--color\/warning-tint,#fbf1e2)]` : String.raw`bg-[var(--color\/section,#f7f7f7)]`}`} message={isInvalidated ? "Approval invalidated. The SRS was edited after approval. Review and request approval again." : "Awaiting approval from Prof. Anil Kulkarni. Requested Dec 6."} showAction={false} tone={isInvalidated ? "Warning" : undefined} />}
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
These styles are contained in the design: ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/255/media_0.png]