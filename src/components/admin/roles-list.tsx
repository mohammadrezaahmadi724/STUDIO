import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Role } from "@/lib/types";
import { ShieldCheck } from "lucide-react";

export function RolesList({ roles }: { roles: Role[] }) {
  return (
    <Card>
      <CardContent className="p-6">
        <Accordion type="single" collapsible className="w-full">
          {roles.map((role) => (
            <AccordionItem value={role.id} key={role.id}>
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <div className="flex items-center gap-3">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                    <span>{role.name}</span>
                    {role.isDefault && <Badge variant="secondary">Default</Badge>}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2">
                <p className="text-muted-foreground mb-4">{role.description}</p>
                <div className="flex flex-wrap gap-2">
                  {role.permissions.map((permission) => (
                    <Badge key={permission} variant="outline" className="font-mono">
                      {permission}
                    </Badge>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
