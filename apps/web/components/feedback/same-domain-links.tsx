// free signals: https://194-242-56-10.sslip.io/m/gh
"use client";

import { useEffect } from "react";
import { followVisitorDomain } from "@rooq/config/same-domain";

/** Keeps links to our other sites on the domain the visitor is browsing (rooq.trade or rooq.space). Renders nothing. */
export function SameDomainLinks() {
  useEffect(() => followVisitorDomain(), []);
  return null;
}
