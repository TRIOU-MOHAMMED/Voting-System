"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Bell,
  X,
  ArrowRight,
  Clock,
  Calendar,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { useRouter } from "next/navigation";

const NotificationOverlay = ({ isOpen, onClose, notification }) => {
  const router = useRouter();

  if (!notification) return null;

  const formatDate = (dateString) => {
    if (!dateString) return "Récemment";
    try {
      const date = new Date(dateString);
      return formatDistanceToNow(date, { addSuffix: true, locale: fr });
    } catch {
      return "Récemment";
    }
  };
  const isAdmin = notification.user_id === notification.poll_user_id;
  const displayMessage = isAdmin
    ? "Le cendage a été complété. Vous pouvez vérifier le rapport complet."
    : `Le sondage "${
        notification.poll_name || ""
      }" est terminé. Merci pour votre participation.`;

  const handleViewResults = () => {
    onClose();
    if (isAdmin) {
      router.push(`/my-polls/${notification.id_poll}`); 
    } else {
      router.push(`/results/${notification.id_poll}`); 
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md md:max-w-lg lg:max-w-xl p-0 overflow-hidden rounded-xl">
        <div className="relative p-6 text-white bg-gradient-to-r from-emerald-600 to-emerald-500">
          <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 text-white"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-start gap-4 pt-4">
            <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Bell className="h-5 w-5" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <DialogTitle className="text-xl font-bold text-white">
                  {notification.titre || "Notification"}
                </DialogTitle>
                {!notification.is_read && (
                  <Badge
                    variant="secondary"
                    className="bg-white/30 text-white border-0"
                  >
                    Nouveau
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-4 text-white/90">
                <div className="flex items-center gap-1 text-sm">
                  <Calendar className="h-3 w-3" />
                  <span>{formatDate(notification.created_at)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-6 space-y-6 border-l-4 border-l-blue-500">
          <Card
            className={`border-gray-700 ${
              isAdmin
                ? "bg-black/90 text-white"
                : "bg-blue-50 dark:bg-blue-950/50 text-black"
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    isAdmin ? "bg-gray-800" : "bg-blue-100 dark:bg-blue-900"
                  }`}
                >
                  <CheckCircle2
                    className={`h-5 w-5 ${
                      isAdmin ? "text-emerald-500" : "text-blue-600"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <h4
                    className={`font-semibold ${
                      isAdmin ? "text-white" : "text-blue-800"
                    }`}
                  >
                    {!isAdmin
                      ? "Cendage terminé !"
                      : `Sondage "${notification.poll_name || ""}" terminé !`}
                  </h4>
                  <p
                    className={`text-sm mt-1 ${
                      isAdmin ? "text-white/90" : "text-blue-700"
                    }`}
                  >
                    {displayMessage}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <div className="flex justify-end">
            <Button variant="default" size="sm" onClick={handleViewResults}>
              Voir les résultats
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Mise à jour: {formatDate(notification.created_at)}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NotificationOverlay;
