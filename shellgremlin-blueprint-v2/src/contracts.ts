/** Planning-only type definitions. Not imported by the existing app. */
export type PlanState = 'approved-plan' | 'proposed' | 'deferred';
export interface FeatureDescriptor {
  readonly id: string;
  readonly title: string;
  readonly decision?: number;
  readonly state: PlanState;
  readonly implemented: false;
}
export interface ExtensionManifest {
  readonly id: string;
  readonly version: string;
  readonly requestedPermissions: readonly string[];
  readonly background: false;
  readonly optionalDependencies: readonly string[];
}
