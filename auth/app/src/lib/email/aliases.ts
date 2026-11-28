import type { TransactionalEmailType } from "./connector";

export function senderAddress(type: TransactionalEmailType, domain: string): string {
  const alias = type === "welcome" ? "hello" : "noreply";
  return `${alias}@${domain}`;
}
