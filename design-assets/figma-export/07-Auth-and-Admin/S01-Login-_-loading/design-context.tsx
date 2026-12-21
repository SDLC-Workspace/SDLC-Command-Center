const assetPathPrefix = "../../assets";
const imgLucidePlus = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucideLoaderCircle = `${assetPathPrefix}/4b5cfa70a8f421a2.svg`;
const imgLucidePlus1 = `${assetPathPrefix}/28bed23b91b9fa3b.svg`;

type ButtonProps = {
  className?: string;
  iconM?: React.ReactNode | null;
  iconS?: React.ReactNode | null;
  label?: string;
  leadingIcon?: boolean;
  size?: "M" | "S";
  state?: "Disabled" | "Loading";
  type?: "Primary" | "Secondary" | "Ghost";
};

function Button({ className, iconM = null, iconS = null, label = "Button", leadingIcon = false, size = "M", state = "Loading", type = "Primary" }: ButtonProps) {
  const isDisabledAndIsSecondaryAndMOrGhostAndS = state === "Disabled" && ((type === "Secondary" && size === "M") || (type === "Ghost" && size === "S"));
  const isGhostAndSAndDisabled = type === "Ghost" && size === "S" && state === "Disabled";
  const isPrimaryAndMAndLoading = type === "Primary" && size === "M" && state === "Loading";
  const isSecondaryAndMAndDisabled = type === "Secondary" && size === "M" && state === "Disabled";
  return (
    <div className={className || `${String.raw`content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] w-[160px] `}${isGhostAndSAndDisabled ? "h-[32px] px-[12px]" : String.raw`h-[40px] px-[var(--space\/16,16px)]`}`} id={isGhostAndSAndDisabled ? "node-14_493" : isSecondaryAndMAndDisabled ? "node-14_352" : "node-14_266"}>
      <div className={`${String.raw`absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)] `}${isDisabledAndIsSecondaryAndMOrGhostAndS ? String.raw`bg-[var(--color\/hover,#f0f0f0)]` : String.raw`bg-[var(--color\/ink,black)]`}`} id={isGhostAndSAndDisabled ? "node-14_494" : isSecondaryAndMAndDisabled ? "node-14_353" : "node-14_267"} data-name="linked-button-base" />
      <div className={`${String.raw`content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 `}${isDisabledAndIsSecondaryAndMOrGhostAndS ? "" : "opacity-0"}`} id={isGhostAndSAndDisabled ? "node-14_496" : isSecondaryAndMAndDisabled ? "node-14_355" : "node-14_269"} data-name="button-content">
        {size === "M" &&
          ((type === "Primary" && state === "Loading") || (type === "Secondary" && state === "Disabled")) &&
          leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:270" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:270;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus} />
              </div>
            </div>
          ))}
        {isPrimaryAndMAndLoading && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="14:273">
            {label}
          </p>
        )}
        {isSecondaryAndMAndDisabled && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/disabled,#8a8a8a)] whitespace-nowrap" data-node-id="14:359">
            {label}
          </p>
        )}
        {isGhostAndSAndDisabled &&
          leadingIcon &&
          (iconS || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="14:497" data-name="leading-icon">
              <div className="relative shrink-0 size-[16px]" data-node-id="I14:497;14:207" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus1} />
              </div>
            </div>
          ))}
        {isGhostAndSAndDisabled && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/disabled,#8a8a8a)] whitespace-nowrap" data-node-id="14:500">
            {label}
          </p>
        )}
      </div>
      {isPrimaryAndMAndLoading && (
        <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 size-[16px] top-1/2" data-node-id="14:274" data-name="loading-spinner">
          <div className="relative shrink-0 size-[16px]" data-node-id="I14:274;14:210" data-name="lucide-loader-circle">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLoaderCircle} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function S01LoginLoading() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="151:5789" data-name="S01 Login / loading">
      <div className="[word-break:break-word] bg-[var(--color\/page,white)] content-stretch flex flex-col h-full items-start justify-center overflow-clip px-[72px] relative shrink-0 w-[720px]" data-node-id="151:5790" data-name="Brand and introduction">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:5791" data-name="Sign-in introduction">
          <p className="font-['Newsreader:SemiBold'] font-semibold leading-[72px] relative shrink-0 text-[64px] text-[color:var(--color\/ink,black)] w-full" data-node-id="151:5792">
            Every phase, in plain sight.
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[24px] max-w-[448px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="151:5793">
            Follow progress, approvals and risks across every phase of your project.
          </p>
        </div>
        <p className="absolute font-['Newsreader:SemiBold'] font-semibold leading-[32px] left-[72px] text-[24px] text-[color:var(--color\/success,#5a8a6e)] top-[48px] whitespace-nowrap" data-node-id="151:5794">
          SDLC Command Center
        </p>
      </div>
      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex flex-col h-full items-center justify-center overflow-clip relative shrink-0 w-[720px]" data-node-id="151:5795" data-name="Authentication section">
        <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[32px] relative rounded-[16px] shrink-0 w-[440px]" data-node-id="151:5796" data-name="Sign-in card">
          <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="151:5797">
            Sign in
          </p>
          <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:5798" data-name="Single sign-on options">
            <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" label="Continue with Google" state="Disabled" type="Secondary" />
            <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" label="Continue with Microsoft" state="Disabled" type="Secondary" />
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="151:5817" data-name="Email sign-in divider">
            <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-px min-w-px relative" data-node-id="151:5818" data-name="Divider rule" />
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5819">
              or
            </p>
            <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-px min-w-px relative" data-node-id="151:5820" data-name="Divider rule" />
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:5821" data-name="Email sign-in form">
            <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="151:5822" data-name="Email field">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/disabled,#8a8a8a)] w-full" data-node-id="I151:5822;18:576">
                Email
              </p>
              <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I151:5822;18:577" data-name="control">
                <div className="bg-[var(--color\/hover,#f0f0f0)] border-[length:var(--border\/width,1px)] border-[var(--color\/disabled,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I151:5822;18:578" data-name="linked-control">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/disabled,#8a8a8a)]" data-node-id="I151:5822;18:578;5:109">
                    ​
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="151:5829" data-name="Password field">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/disabled,#8a8a8a)] w-full" data-node-id="I151:5829;18:576">
                Password
              </p>
              <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I151:5829;18:577" data-name="control">
                <div className="bg-[var(--color\/hover,#f0f0f0)] border-[length:var(--border\/width,1px)] border-[var(--color\/disabled,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I151:5829;18:578" data-name="linked-control">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/disabled,#8a8a8a)]" data-node-id="I151:5829;18:578;5:109">
                    ​
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="151:5836" data-name="Password recovery">
              <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Forgot password?" size="S" state="Disabled" type="Ghost" />
            </div>
          </div>
          <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="151:5848" data-name="Sign in">
            <div className="absolute bg-[var(--color\/ink,black)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I151:5848;14:267" data-name="linked-button-base" />
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex items-center justify-center left-1/2 size-[16px] top-1/2" data-node-id="I151:5848;14:274" data-name="loading-spinner">
              <div className="relative shrink-0 size-[16px]" data-node-id="I151:5848;14:274;14:210" data-name="lucide-loader-circle">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLoaderCircle} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-start justify-center overflow-clip relative shrink-0 w-full" data-node-id="151:5861" data-name="Invitation note">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5862">
              Access is by invitation only.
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
These styles are contained in the design: display: Font(family: "Newsreader", style: SemiBold, size: 64, weight: 600, lineHeight: 72, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/315/media_0.png]