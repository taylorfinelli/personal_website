/** Shared content types. All site copy lives in `src/data` so that sections
 *  stay presentational and content can be edited without touching layout. */

export interface Role {
  title: string;
  /** Human-readable range, e.g. "October 2026 – Present". */
  period: string;
  /** Sort key: end of the role as YYYY-MM, or "present" for a current role. */
  end: string;
  description: string;
}

export interface ExperienceEntry {
  organization: string;
  /** Years-only span across all roles at this organization, e.g. "2025 — Present". */
  span: string;
  /** One organization may hold several roles (shows progression in place). */
  roles: Role[];
}

/**
 * Structure for a future long-form project case study.
 *
 * Nothing renders a case study today — `Project.caseStudy` is intentionally
 * absent on every current project, and `SelectedWork` only shows a "Read the
 * case study" link when one is present. To add one later: fill in these
 * fields, give the project a `caseStudyHref`, and render the sections in
 * order on a dedicated page. No placeholder studies should ship.
 */
export interface CaseStudy {
  businessContext: string;
  problemStatement: string;
  existingWorkflow: string;
  proposedSolution: string;
  implementation: string;
  trainingAndKnowledgeTransfer: string;
  measuredOutcomes: string;
  lessonsLearned: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  /** e.g. "Applied AI · Independent project" */
  category: string;
  description: string;
  topics: string[];
  /** Only ever set for verified, public URLs. */
  links?: ProjectLink[];
  caseStudy?: CaseStudy;
  caseStudyHref?: string;
}

export interface CommunityEntry {
  organization: string;
  href?: string;
  description: string;
  /**
   * Typographically emphasised recognition line, rendered below the body.
   * Split so only the award name carries the link, not the whole sentence.
   */
  recognition?: {
    lead: string;
    award: { label: string; href?: string };
    trail: string;
  };
}

export interface EducationEntry {
  institution: string;
  credential: string;
  details: string[];
}
