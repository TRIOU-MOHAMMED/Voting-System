import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bell, Check, Trash2 } from "lucide-react";

function Notification({ notification, markAsRead, deleteNotification }) {
  console.log(notification);
  return (
    <div>
      <div
        className={cn(
          "flex gap-4 p-4 transition-colors hover:bg-muted/50",
          !notification.is_read && "bg-primary/5"
        )}
      >
        <Avatar className="size-10 shrink-0">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {notification.titre.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="font-semibold text-sm leading-relaxed">
              {notification.titre}
            </p>
            {!notification.is_read && (
              <Badge variant="default" className="shrink-0">
                Nouveau
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {notification.message}
          </p>
          <div className="flex items-center gap-2 pt-1">
            {!notification.is_read && (
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  markAsRead(notification.id, notification.is_read);
                }}
                className="h-7 text-xs"
              >
                <Check className="size-3" />
                Marquer comme lu
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                deleteNotification(notification.id, notification.is_read);
              }}
              className="h-7 text-xs text-destructive hover:text-destructive"
            >
              <Trash2 className="size-3" />
              Supprimer
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Notification;
