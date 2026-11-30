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
  metadataDescription: string;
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
      "An in-development, rule-driven system for structuring product inputs, applicability logic, and traceable compliance-planning outputs with mandatory human review.",
    metadataDescription:
      "An in-development compliance planning architecture for traceable product inputs, deterministic applicability logic, and mandatory expert review.",
    description:
      "An in-development planning architecture connecting structured product inputs, deterministic applicability logic, missing information, draft outputs, and expert review.",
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
        "This in-development system is intended to turn structured product and market inputs into traceable draft compliance-planning outputs. Applicability remains deterministic, unresolved questions stay visible, and expert review is mandatory.",
      challenge:
        "Compliance planning requires product characteristics, target markets, regulatory domains, missing information, applicability rules, required evidence, and review decisions to remain coordinated. Those inputs can be incomplete and rules can change by market, while proprietary knowledge must stay protected and every conclusion still requires expert judgment.",
      approach:
        "The current architecture is designed to move from structured Product DNA and classification through deterministic applicability rules, requirement packages, and draft outputs. AI may support explanation or drafting, but it does not determine final applicability. Missing inputs and open questions remain explicit, with human review serving as a required system boundary.",
      evidence: {
        caption:
          "Public-safe architecture summary of the intended planning flow; it is not evidence of a finished product.",
        facts: [
          {
            label: "Development focus",
            value: "Structure, traceability, and review",
          },
          {
            label: "Decision boundary",
            value: "Deterministic applicability; AI does not decide scope",
          },
          {
            label: "Public boundary",
            value: "Architecture only; no public demonstration",
          },
        ],
        decisions: [
          {
            title: "Structure inputs before rules",
            description:
              "The design uses explicit Product DNA and classification fields so the planning context can be reviewed before any applicability path is evaluated.",
          },
          {
            title: "Separate decisions from drafting",
            description:
              "Applicability remains deterministic and traceable; AI assistance may explain or draft text but cannot establish the final compliance scope.",
          },
          {
            title: "Make expert review a system boundary",
            description:
              "Carry assumptions, missing inputs, and open questions into review instead of hiding them behind an apparently final plan.",
          },
        ],
      },
      systemSections: [
        {
          title: "Structured product inputs",
          description:
            "The current design starts with Product DNA and target-market inputs that establish the planning context.",
        },
        {
          title: "Product classification",
          description:
            "Classification is intended to organize the attributes that may affect later rule evaluation.",
        },
        {
          title: "Applicability rules",
          description:
            "Deterministic rule paths are being developed without exposing proprietary rule content.",
        },
        {
          title: "Requirement packages",
          description:
            "The architecture is intended to group related requirements without implying complete rule coverage.",
        },
        {
          title: "Structured draft output",
          description:
            "Draft output structures are intended to carry source inputs, assumptions, and planning context forward.",
        },
        {
          title: "Missing inputs and open questions",
          description:
            "Unresolved information remains visible for follow-up instead of being converted into an unsupported conclusion.",
        },
        {
          title: "Human review",
          description:
            "Expert review remains mandatory before any draft output can inform an operational decision.",
        },
      ],
      currentState:
        "The project remains in active development, with no public demonstration and no readiness for external operational use. Rule coverage, output structures, and review behavior are still being implemented and validated. This public record describes architecture and workflow only; proprietary rules, internal datasets, and company-sensitive material are excluded. Any output remains draft material requiring expert review.",
      nextSteps: [
        "Validate rule accuracy against representative product scenarios.",
        "Improve missing-input and open-question handling.",
        "Strengthen traceability from source inputs through applicability decisions and draft outputs.",
        "Verify output structures and the expert-review workflow with controlled test coverage.",
        "Determine whether any future implementation can meet the separate gate for a public-safe demonstration.",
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
          "The project remains in active development. This public page describes architecture and workflow only; no public demonstration is available. Proprietary rules and internal data are excluded, and expert review remains mandatory.",
      },
    ],
    validationNotes: [
      {
        description:
          "Architecture, rule-library boundaries, and output structures are being tested iteratively. Full regulatory coverage and production readiness have not been established.",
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
