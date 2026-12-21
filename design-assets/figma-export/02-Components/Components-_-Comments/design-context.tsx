const assetPathPrefix = "../../assets";
type MentionHighlightProps = {
  className?: string;
  mention?: string;
};

function MentionHighlight({ className, mention = "@name" }: MentionHighlightProps) {
  return (
    <div className={className || "bg-[var(--color\\/hover,#f0f0f0)] content-stretch flex items-center px-[var(--space\\/4,4px)] relative rounded-[var(--space\\/4,4px)]"} data-node-id="36:1144" data-name="mention-highlight">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:1145">
        {mention}
      </p>
    </div>
  );
}

export default function ComponentsComments() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col gap-[var(--space\/48,48px)] items-start p-[var(--space\/48,48px)] relative size-full" data-node-id="36:738" data-name="Components / Comments">
      <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:739">
        Components / Comments
      </p>
      <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:740" data-name="comment-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:741">
          Comment
        </p>
        <div className="content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="36:798" data-name="variant-labels">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[318px]" data-node-id="36:799" data-name="variant-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:800">
              Default
            </p>
          </div>
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[318px]" data-node-id="36:801" data-name="variant-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:802">
              Edited
            </p>
          </div>
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[318px]" data-node-id="36:803" data-name="variant-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:804">
              Resolved
            </p>
          </div>
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[318px]" data-node-id="36:805" data-name="variant-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:806">
              Deleted
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:742" data-name="mention-highlight-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:743">
          Mention highlight
        </p>
        <MentionHighlight className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex items-center px-[var(--space\/4,4px)] relative rounded-[var(--space\/4,4px)] shrink-0" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:744" data-name="composer-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:745">
          Composer
        </p>
        <div className="content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="36:1146" data-name="variant-labels">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[660px]" data-node-id="36:1147" data-name="variant-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1148">
              Default
            </p>
          </div>
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[660px]" data-node-id="36:1149" data-name="variant-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1150">
              With mention list
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:746" data-name="citation-chip-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:747">
          Citation chip
        </p>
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
These styles are contained in the design: h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/230/media_0.png]