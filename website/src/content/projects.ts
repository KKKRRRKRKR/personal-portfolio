export type ProjectLifecycleStatus =
  "active-development" | "case-study-in-preparation" | "available" | "archived";

export type ProjectVisibility = "public" | "private";
export type ProjectIndexability = "index" | "noindex";

export interface ProjectSystemSection {
  title: string;
  description: string;
}

export interface ProjectEvidence {
  caption: string;
  decisions: readonly { title: string; description: string }[];
  facts: readonly { label: string; value: string }[];
}

export interface ProjectEvidenceFigure {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  disclosure?: string;
}

type DestinationPresentation = {
  label?: string;
  accessibilityDescription?: string;
  externalBehavior?: "same-tab" | "new-tab";
};

export type LiveToolDestination =
  | (DestinationPresentation & {
      availability: "unavailable" | "planned";
      url?: never;
    })
  | (DestinationPresentation & {
      availability: "preview" | "available";
      url: string;
    });

export type PublicDestination =
  | (DestinationPresentation & {
      availability: "unavailable" | "planned";
      url?: never;
    })
  | (DestinationPresentation & {
      availability: "available";
      url: string;
    });

export interface ProjectDestinations {
  liveTool: LiveToolDestination;
  repository: PublicDestination;
  documentation: PublicDestination;
}

export interface ProjectReleaseMetadata {
  publicToolVersion?: string;
  releaseDate?: string;
  datasetVersion?: string;
  datasetDate?: string;
  deploymentState: "not-deployed" | "preview" | "production" | "archived";
}

export interface ProjectContentNote {
  title?: string;
  description: string;
}

export type ProjectVisual =
  | {
      kind: "system-illustration";
      illustration: "planning-flow";
    }
  | {
      kind: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
      disclosure?: string;
      source?: string;
    }
  | {
      kind: "none";
      label?: string;
      description?: string;
    };

interface ProjectCaseStudyContent {
  eyebrow: string;
  detailIntroduction: string;
  challenge: string;
  approach: string;
  evidence: ProjectEvidence;
  interfaceEvidence?: readonly ProjectEvidenceFigure[];
  systemSections: readonly ProjectSystemSection[];
  currentState: string;
  nextSteps: readonly string[];
}

export type ProjectCaseStudy =
  | { availability: "unavailable" }
  | (ProjectCaseStudyContent & {
      availability: "in-preparation" | "available";
    });

export interface ProjectRecord {
  slug: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  role?: string;
  disciplines: readonly string[];
  projectType: string;
  status: ProjectLifecycleStatus;
  statusLabel: string;
  featured: boolean;
  visibility: ProjectVisibility;
  indexability: ProjectIndexability;
  order: number;
  visual: ProjectVisual;
  caseStudy: ProjectCaseStudy;
  destinations: ProjectDestinations;
  release?: ProjectReleaseMetadata;
  validationNotes?: readonly ProjectContentNote[];
  disclosureNotes?: readonly ProjectContentNote[];
}

export type ProjectWithCaseStudy = ProjectRecord & {
  caseStudy: Exclude<ProjectCaseStudy, { availability: "unavailable" }>;
};

const projectRecords = [
  {
    slug: "compliance-plan-generator",
    index: "02",
    title: "Compliance Plan Generator",
    summary:
      "A structured decision system that converts product inputs and rule logic into a reviewable draft compliance plan.",
    description:
      "A traceable planning workflow that connects structured product inputs, deterministic requirement logic, review outputs, assumptions, and human confirmation.",
    disciplines: [
      "Decision system",
      "Compliance workflow",
      "Rule-based planning",
    ],
    projectType: "Rule-based planning system",
    status: "active-development",
    statusLabel: "In active development",
    featured: true,
    visibility: "public",
    indexability: "index",
    order: 2,
    visual: {
      kind: "system-illustration",
      illustration: "planning-flow",
    },
    caseStudy: {
      availability: "in-preparation",
      eyebrow: "Project record / compliance systems",
      detailIntroduction:
        "The planning system converts product facts and rule applicability into a reviewable draft plan while keeping assumptions, missing inputs, and the human confirmation step visible throughout.",
      challenge:
        "Compliance planning requires structured product inputs, rule applicability, traceable outputs, assumptions, and human review. Relevant information may be distributed across documents and reviewer knowledge, so the project focuses on making the planning workflow more structured and reviewable.",
      approach:
        "The approach starts with structured Product DNA inputs and deterministic applicability logic, then groups results into requirement packages and reviewable draft outputs. Assumptions and missing inputs remain visible, with human review serving as the final confirmation step.",
      evidence: {
        caption:
          "Sanitized decision-flow model showing how product facts, deterministic logic, and human review remain traceable in the planning workflow.",
        facts: [
          {
            label: "Input scope",
            value: "Structured product and market facts",
          },
          {
            label: "System scope",
            value: "6 connected planning and review areas",
          },
          {
            label: "Decision boundary",
            value: "Draft output requires human confirmation",
          },
        ],
        decisions: [
          {
            title: "Structure inputs before rules",
            description:
              "Use explicit Product DNA fields so the planning context is visible before a rule path is evaluated.",
          },
          {
            title: "Keep assumptions in the output",
            description:
              "Carry uncertainty and incomplete information forward rather than hiding it behind an apparently final plan.",
          },
          {
            title: "Make review a system boundary",
            description:
              "Treat human confirmation as a required control, not a postscript to an automated recommendation.",
          },
        ],
      },
      systemSections: [
        {
          title: "Product inputs",
          description:
            "Structured Product DNA fields that establish the planning context.",
        },
        {
          title: "Product classification",
          description:
            "A clear representation of the product attributes used for planning.",
        },
        {
          title: "Rule logic",
          description:
            "A deterministic path for evaluating applicability without exposing rule content.",
        },
        {
          title: "Requirement packages",
          description:
            "Grouped planning material that keeps related requirements reviewable.",
        },
        {
          title: "Draft plan output",
          description:
            "A traceable draft that carries inputs, assumptions, and planning context forward.",
        },
        {
          title: "Human review",
          description:
            "A final confirmation point for reviewing draft outputs and unresolved inputs.",
        },
      ],
      currentState:
        "The system architecture and data models are under active development. A lightweight rule-based implementation path is being validated, and outputs remain draft material requiring human review.",
      nextSteps: [
        "Continue aligning inputs, rule logic, requirement packages, and output fields.",
        "Validate the deterministic rule path with a smaller implementation.",
        "Prepare sanitized interface views and workflow documentation.",
        "Preserve traceability and human-review controls.",
      ],
    },
    destinations: {
      liveTool: { availability: "unavailable" },
      repository: { availability: "unavailable" },
      documentation: { availability: "unavailable" },
    },
    disclosureNotes: [
      {
        description:
          "The project is in active development and does not currently offer a public demo.",
      },
    ],
  },
] satisfies readonly ProjectRecord[];

export const projects: readonly ProjectRecord[] = [...projectRecords].sort(
  (first, second) => first.order - second.order,
);

export const publicProjects = projects.filter(
  (project) => project.visibility === "public",
);

export const featuredProjects = publicProjects.filter(
  (project) => project.featured,
);

export function hasCaseStudy(
  project: ProjectRecord,
): project is ProjectWithCaseStudy {
  return project.caseStudy.availability !== "unavailable";
}

export const publicCaseStudyProjects: readonly ProjectWithCaseStudy[] =
  publicProjects.filter(hasCaseStudy);

export function getPublicCaseStudyBySlug(
  slug: string,
): ProjectWithCaseStudy | undefined {
  return publicCaseStudyProjects.find((project) => project.slug === slug);
}

export function getRelatedPublicCaseStudy(
  currentSlug: string,
): ProjectWithCaseStudy | undefined {
  return publicCaseStudyProjects.find(
    (candidate) => candidate.slug !== currentSlug,
  );
}
