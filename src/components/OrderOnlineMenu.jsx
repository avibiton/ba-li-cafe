import React from "react";
import { ShoppingBag, ChevronDown, ExternalLink } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import sauceLogo from "@/components/logos/sauce-logo.svg";
import uberEatsLogo from "@/components/logos/ubereats-logo.svg";
import doorDashLogo from "@/components/logos/doordash-logo.svg";
import { trackEvent, trackFb, EVENTS } from "@/lib/analytics";

export const ORDER_PROVIDERS = [
  {
    id: "sauce",
    name: "Sauce",
    logo: sauceLogo,
    href: "https://getsauce.com/order/ba-li-cafe/menu?utm_source=wp-site&utm_medium=order-now",
  },
  {
    id: "ubereats",
    name: "Uber Eats",
    logo: uberEatsLogo,
    href: "https://www.ubereats.com/store/bali-kosher-cafe/EmFHqEiBVaKGtWXIT-HeBQ?diningMode=DELIVERY&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMjQ0MzMlMjBTdGlybGluZyUyMFJkJTIyJTJDJTIycmVmZXJlbmNlJTIyJTNBJTIyQ2hJSjRlaUVESm1wMllnUnY1NG54Rm5FamN3JTIyJTJDJTIycmVmZXJlbmNlVHlwZSUyMiUzQSUyMmdvb2dsZV9wbGFjZXMlMjIlMkMlMjJsYXRpdHVkZSUyMiUzQTI2LjA0NzI1MDclMkMlMjJsb25naXR1ZGUlMjIlM0EtODAuMjA1Nzk2OSU3RA%3D%3D&ps=1",
  },
  {
    id: "doordash",
    name: "DoorDash",
    logo: doorDashLogo,
    href: "https://www.doordash.com/store/ba-li-kosher-cafe-fort-lauderdale-46319775/125023224/?dd_device_id=dx_4ac56dbe90fb4ade889f0a7391d0734d&pickup=true&utm_source=native_app_banner&web_consumer_id=dx_4ac56dbe90fb4ade889f0a7391d0734d",
  },
];

const TRIGGER_STYLES = {
  outline: "gap-1.5 border border-primary/40 text-primary px-4 py-2 hover:bg-primary/5",
  mobile: "w-full justify-center gap-2 border border-primary/40 text-primary px-5 py-3 hover:bg-primary/5",
  floating: "gap-2 bg-primary text-primary-foreground px-5 py-3.5 shadow-xl hover:bg-primary/90",
  hero: "gap-2 border border-white/50 text-white px-8 py-3.5 tracking-wide hover:bg-white/10",
};

export default function OrderOnlineMenu({ variant = "outline", label = "Order Online", onSelect, className = "" }) {
  const iconClass = variant === "outline" ? "w-3.5 h-3.5" : "w-4 h-4";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={`group inline-flex items-center rounded-full font-body text-sm font-medium transition-colors ${TRIGGER_STYLES[variant]} ${className}`}
      >
        <ShoppingBag className={iconClass} />
        {label}
        <ChevronDown className={`${iconClass} transition-transform duration-200 group-data-[state=open]:rotate-180`} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={variant === "hero" ? "center" : "end"} className="w-60 p-1.5">
        {ORDER_PROVIDERS.map((provider) => (
          <DropdownMenuItem key={provider.id} asChild>
            <a
              href={provider.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent(EVENTS.ONLINE_ORDER_CLICK, { provider: provider.id });
                trackFb("InitiateCheckout", { content_name: provider.name });
                if (onSelect) onSelect();
              }}
              className="flex cursor-pointer items-center gap-3 px-2.5 py-2.5"
            >
              <span className="flex h-7 w-[88px] shrink-0 items-center">
                <img
                  src={provider.logo}
                  alt={provider.name}
                  className="max-h-7 max-w-[88px] w-auto object-contain object-left"
                />
              </span>
              <span className="flex-1 font-body text-sm">{provider.name}</span>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}