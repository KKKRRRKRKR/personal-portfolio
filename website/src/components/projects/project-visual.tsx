import type { ProjectRecord } from "@/content/projects";

type ProjectVisualVariant =
  "detail" | "feature" | "index" | "interface" | "overview";

type ProjectVisualProps = {
  project: ProjectRecord;
  variant?: ProjectVisualVariant;
};

const planningCopy: Record<
  ProjectVisualVariant,
  { caption: string; title: string }
> = {
  overview: {
    title: "Planning system overview",
    caption: "A public-safe overview of the structured planning path.",
  },
  feature: {
    title: "Traceable planning flow",
    caption:
      "A public-safe view of the relationship between inputs, rule logic, and review.",
  },
  index: {
    title: "Requirement planning flow",
    caption:
      "A public-safe representation of the workflow from product facts to a reviewable draft.",
  },
  detail: {
    title: "Draft-plan decision path",
    caption:
      "A closer public-safe view of the control points that keep a draft plan reviewable.",
  },
  interface: {
    title: "Review boundary view",
    caption:
      "A public-safe interface view of assumptions and human confirmation in the planning flow.",
  },
};

export function ProjectVisual({
  project,
  variant = "feature",
}: ProjectVisualProps) {
  if (project.visual.kind === "image") {
    return (
      <figure className={`project-visual project-visual--${variant}`}>
        <div className="project-visual__canvas">
          {/* Project image sources are content-managed and may be local or remote. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={project.visual.alt}
            className="project-visual__image"
            height={project.visual.height}
            src={project.visual.src}
            width={project.visual.width}
          />
        </div>
        {project.visual.caption ||
        project.visual.disclosure ||
        project.visual.source ? (
          <figcaption>
            {project.visual.caption ? (
              <span>{project.visual.caption}</span>
            ) : null}
            {project.visual.disclosure}
            {project.visual.source ? `Source: ${project.visual.source}` : null}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  if (project.visual.kind === "none") {
    return (
      <figure
        className={`project-visual project-visual--${variant} project-visual--text-first`}
      >
        <div className="project-visual__canvas project-visual__fallback">
          <p>{project.visual.label ?? "Text-first project record"}</p>
        </div>
        {project.visual.description ? (
          <figcaption>{project.visual.description}</figcaption>
        ) : null}
      </figure>
    );
  }

  const copy = planningCopy[variant];

  return (
    <figure className={`project-visual project-visual--${variant}`}>
      <div className="project-visual__canvas">
        <PlanningVisual variant={variant} />
      </div>
      <figcaption>
        <span>{copy.title}</span>
        {copy.caption}
      </figcaption>
    </figure>
  );
}

function PlanningVisual({ variant }: { variant: ProjectVisualVariant }) {
  const isDetail = variant === "detail" || variant === "interface";

  return (
    <svg
      aria-label="Public-safe compliance planning decision-flow diagram"
      className="project-visual__svg"
      role="img"
      viewBox="0 0 720 450"
    >
      <rect fill="#F4F4F4" height="450" width="720" />
      <text fill="#161616" fontSize="19" fontWeight="600" x="42" y="55">
        {isDetail ? "Review boundary view" : "Planning decision flow"}
      </text>
      <text fill="#717171" fontSize="12" x="42" y="80">
        Public-safe example · traceable draft workflow
      </text>
      <g fill="#FFFFFF" stroke="#272727" strokeWidth="1.25">
        <rect height="90" rx="3" width="175" x="42" y="150" />
        <rect height="90" rx="3" width="175" x="273" y="150" />
        <rect height="90" rx="3" width="175" x="504" y="150" />
        <rect height="82" rx="3" width="175" x="273" y="300" />
      </g>
      <g fill="#161616" fontSize="15" fontWeight="600">
        <text x="62" y="184">
          Product inputs
        </text>
        <text x="293" y="184">
          Rule logic
        </text>
        <text x="524" y="184">
          Draft plan
        </text>
        <text x="293" y="334">
          Human review
        </text>
      </g>
      <g fill="#666666" fontSize="11">
        <text x="62" y="210">
          Product DNA
        </text>
        <text x="62" y="226">
          Market context
        </text>
        <text x="293" y="210">
          Applicability
        </text>
        <text x="293" y="226">
          Requirement packages
        </text>
        <text x="524" y="210">
          Assumptions
        </text>
        <text x="524" y="226">
          Traceable output
        </text>
        <text x="293" y="360">
          Confirm and resolve
        </text>
      </g>
      <g fill="none" stroke="#4A4A4A" strokeWidth="1.5">
        <path d="M217 195H273" />
        <path d="M448 195H504" />
        <path d="M591 240V270H361V300" />
      </g>
      <g fill="#4A4A4A">
        <path d="m266 190 7 5-7 5z" />
        <path d="m497 190 7 5-7 5z" />
        <path d="m356 295 5 7 5-7z" />
      </g>
      <line stroke="#D2D2D2" x1="42" x2="678" y1="416" y2="416" />
      <text fill="#666666" fontSize="11" x="42" y="438">
        Decisions remain reviewable; automation does not replace confirmation.
      </text>
    </svg>
  );
}
