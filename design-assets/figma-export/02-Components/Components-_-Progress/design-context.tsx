const assetPathPrefix = "../../assets";
type MiniPhaseSegmentProps = {
  className?: string;
  status?: "Not started" | "In progress" | "In review" | "Blocked" | "Completed";
};

function MiniPhaseSegment({ className, status = "Not started" }: MiniPhaseSegmentProps) {
  const isBlocked = status === "Blocked";
  const isCompleted = status === "Completed";
  const isInProgress = status === "In progress";
  const isInReview = status === "In review";
  return <div className={className || `${String.raw`h-[8px] relative rounded-[var(--radius\/chip,999px)] w-[160px] `}${isCompleted ? String.raw`bg-[var(--color\/success,#5a8a6e)]` : isBlocked ? String.raw`bg-[var(--color\/danger,#c0444a)]` : isInReview ? String.raw`bg-[var(--color\/warning,#c9873b)]` : isInProgress ? String.raw`bg-[var(--color\/ink,black)]` : String.raw`bg-[var(--color\/border,#e6e6e6)]`}`} id={isCompleted ? "node-18_1122" : isBlocked ? "node-18_1121" : isInReview ? "node-18_1120" : isInProgress ? "node-18_1119" : "node-18_1118"} />;
}

function MiniPhaseBar({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex gap-[2px] h-[8px] items-center relative w-[600px]"} data-node-id="18:1125" data-name="mini-phase-bar">
      <MiniPhaseSegment className="bg-[var(--color\/border,#e6e6e6)] h-[8px] relative rounded-[var(--radius\/chip,999px)] shrink-0 w-[84px]" />
      <MiniPhaseSegment className="bg-[var(--color\/ink,black)] h-[8px] relative rounded-[var(--radius\/chip,999px)] shrink-0 w-[84px]" status="In progress" />
      <MiniPhaseSegment className="bg-[var(--color\/warning,#c9873b)] h-[8px] relative rounded-[var(--radius\/chip,999px)] shrink-0 w-[84px]" status="In review" />
      <MiniPhaseSegment className="bg-[var(--color\/danger,#c0444a)] h-[8px] relative rounded-[var(--radius\/chip,999px)] shrink-0 w-[84px]" status="Blocked" />
      <MiniPhaseSegment className="bg-[var(--color\/success,#5a8a6e)] h-[8px] relative rounded-[var(--radius\/chip,999px)] shrink-0 w-[84px]" status="Completed" />
      <MiniPhaseSegment className="bg-[var(--color\/border,#e6e6e6)] h-[8px] relative rounded-[var(--radius\/chip,999px)] shrink-0 w-[84px]" />
      <MiniPhaseSegment className="bg-[var(--color\/border,#e6e6e6)] h-[8px] relative rounded-[var(--radius\/chip,999px)] shrink-0 w-[84px]" />
    </div>
  );
}

function CriteriaCounter({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--space\\/8,8px)] h-[36px] items-start relative w-[420px]"} data-node-id="18:288" data-name="criteria-counter">
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:289">
        4 of 6 criteria met
      </p>
      <div className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex h-[8px] items-start overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 w-[420px]" data-node-id="18:290" data-name="track">
        <div className="bg-[var(--color\/ink,black)] h-[8px] relative rounded-[var(--radius\/chip,999px)] shrink-0 w-[280px]" data-node-id="18:291" data-name="progress-fill" />
      </div>
    </div>
  );
}

export default function ComponentsProgress() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col gap-[var(--space\/48,48px)] items-start p-[var(--space\/48,48px)] relative size-full" data-node-id="18:202" data-name="Components / Progress">
      <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:203">
        Components / Progress
      </p>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-[1344px] whitespace-nowrap" data-node-id="18:207" data-name="progress-bar">
        <p className="font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)]" data-node-id="18:208">
          Progress bar
        </p>
        <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start not-italic overflow-clip relative shrink-0 w-[1344px]" data-node-id="18:209" data-name="progress-bar-labels">
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[210px]" data-node-id="18:210" data-name="bar-only-0">
            <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="18:211">
              Bar only
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="18:212">
              0%
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[210px]" data-node-id="18:213" data-name="bar-only-60">
            <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="18:214">
              Bar only
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="18:215">
              60%
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[210px]" data-node-id="18:216" data-name="bar-only-100">
            <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="18:217">
              Bar only
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="18:218">
              100%
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[210px]" data-node-id="18:219" data-name="with-percentage-0">
            <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="18:220">
              With percentage
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="18:221">
              0%
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[210px]" data-node-id="18:222" data-name="with-percentage-60">
            <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="18:223">
              With percentage
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="18:224">
              60%
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[210px]" data-node-id="18:225" data-name="with-percentage-100">
            <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="18:226">
              With percentage
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="18:227">
              100%
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-[1344px]" data-node-id="18:248" data-name="progress-ring">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:249">
          Progress ring
        </p>
        <div className="content-stretch flex gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-[576px]" data-node-id="18:250" data-name="progress-ring-labels">
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[56px]" data-node-id="18:251" data-name="56-0">
            <div className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[0] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:252">
              <p className="leading-[16px] mb-0">56 px</p>
              <p className="leading-[16px]">0%</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[56px]" data-node-id="18:253" data-name="56-60">
            <div className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[0] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:254">
              <p className="leading-[16px] mb-0">56 px</p>
              <p className="leading-[16px]">60%</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[56px]" data-node-id="18:255" data-name="56-100">
            <div className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[0] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:256">
              <p className="leading-[16px] mb-0">56 px</p>
              <p className="leading-[16px]">100%</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[96px]" data-node-id="18:257" data-name="96-0">
            <div className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[0] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:258">
              <p className="leading-[16px] mb-0">96 px</p>
              <p className="leading-[16px]">0%</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[96px]" data-node-id="18:259" data-name="96-60">
            <div className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[0] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:260">
              <p className="leading-[16px] mb-0">96 px</p>
              <p className="leading-[16px]">60%</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-[96px]" data-node-id="18:261" data-name="96-100">
            <div className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[0] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:262">
              <p className="leading-[16px] mb-0">96 px</p>
              <p className="leading-[16px]">100%</p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-[1344px]" data-node-id="18:286" data-name="criteria-counter">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:287">
          Criteria counter
        </p>
        <CriteriaCounter className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[36px] items-start relative shrink-0 w-[420px]" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-[1344px]" data-node-id="18:1014" data-name="module-by-phase-grid-cell">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:1015">
          Module-by-phase grid cell
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:1016">
          Default / Selected
        </p>
        <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-[624px]" data-node-id="18:1017" data-name="grid-status-labels">
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[64px]" data-node-id="18:1018" data-name="not-started-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="18:1019">
              Not started
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[64px]" data-node-id="18:1020" data-name="in-progress-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="18:1021">
              In progress
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[64px]" data-node-id="18:1022" data-name="in-review-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="18:1023">
              In review
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[64px]" data-node-id="18:1024" data-name="blocked-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="18:1025">
              Blocked
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[64px]" data-node-id="18:1026" data-name="completed-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="18:1027">
              Completed
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[64px]" data-node-id="18:1028" data-name="delayed-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="18:1029">
              Delayed
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[64px]" data-node-id="18:1030" data-name="at-risk-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="18:1031">
              At risk
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[64px]" data-node-id="18:1032" data-name="not-applicable-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="18:1033">
              Not applicable
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-[1344px]" data-node-id="18:1105" data-name="mini-phase-bar">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:1106">
          Mini phase bar
        </p>
        <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-[864px]" data-node-id="18:1107" data-name="segment-status-labels">
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="18:1108" data-name="not-started-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:1109">
              Not started
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="18:1110" data-name="in-progress-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:1111">
              In progress
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="18:1112" data-name="in-review-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:1113">
              In review
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="18:1114" data-name="blocked-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:1115">
              Blocked
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="18:1116" data-name="completed-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:1117">
              Completed
            </p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:1124">
          Mini phase bar / seven segments
        </p>
        <MiniPhaseBar className="content-stretch flex gap-[2px] h-[8px] items-center relative shrink-0 w-[600px]" />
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
These styles are contained in the design: h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/226/media_0.png]