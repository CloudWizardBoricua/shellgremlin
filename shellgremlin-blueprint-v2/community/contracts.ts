/** Conceptual wire types; NOT a network implementation. */
export interface PublicQuestionDraft {
  readonly title: string;
  readonly body: string;
  readonly topics: readonly string[];
  readonly publicRepoUrl?: string;
  readonly requiresHumanApproval: true;
}
export interface GremlinQuestionDraft {
  readonly recipientPublicId: string;
  readonly question: string;
  readonly sharedContextPreview: string;
  readonly requiresHumanApproval: true;
}
