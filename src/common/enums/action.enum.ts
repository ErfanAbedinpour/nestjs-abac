/** Actions performed on resources — part of the ABAC evaluation context. */
export enum Action {
  Read = 'read',
  Create = 'create',
  Update = 'update',
  Delete = 'delete',
  Manage = 'manage',
}
