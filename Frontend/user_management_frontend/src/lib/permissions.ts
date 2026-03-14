export function hasPermission(
  actions: string[],
  permission: string
) {
  return actions.includes(permission);
}