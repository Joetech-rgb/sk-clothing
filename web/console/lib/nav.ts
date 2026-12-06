/**
 * The console's navigation. Each entry names the backend permission that unlocks it, using the
 * permission names the backend defines. This file decides nothing about who may do what: the
 * server sends the person's permission list and enforces every action itself. An entry only
 * appears when the server says the person has its permission.
 */

export interface NavItem {
  /** URL part after "/" */
  slug: string;
  label: string;
  /** A Django permission code such as "orders.pack_order". */
  permission: string;
}

export const NAV: readonly NavItem[] = [
  { slug: "orders/pack", label: "Orders to pack", permission: "orders.pack_order" },
  { slug: "orders/dispatch", label: "Dispatch", permission: "orders.dispatch_order" },
  { slug: "orders/pay-on-delivery", label: "Confirm pay on delivery", permission: "orders.confirm_cod_order" },
  { slug: "orders/delivery-fee", label: "Set delivery fee", permission: "orders.set_delivery_quote" },
  { slug: "orders/delivery-code", label: "Reissue delivery code", permission: "orders.reissue_delivery_code" },
  { slug: "delivery/confirm", label: "Confirm delivery", permission: "delivery.confirm_delivery" },
];

export function visibleNav(permissions: ReadonlySet<string>): NavItem[] {
  return NAV.filter((item) => permissions.has(item.permission));
}

export function findNavItem(slug: string): NavItem | undefined {
  return NAV.find((item) => item.slug === slug);
}
