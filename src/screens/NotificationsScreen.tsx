import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";

export function NotificationsScreen() {

  const auth = useAuth();

  const activeMember = auth?.activeMember;

  const [notifications, setNotifications] = useState<any[]>([]);


  useEffect(() => {

    const loadNotifications = async () => {

      if (!activeMember) return;


      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("receiver_member_id", activeMember.id)
        .order("created_at", { ascending: false });


      if (!error && data) {
        setNotifications(data);
      }

    };


    loadNotifications();

  }, [activeMember?.id]);


  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Notifications
      </h1>


      {notifications.length === 0 ? (

        <p className="text-gray-500">
          No notifications
        </p>

      ) : (

        notifications.map((n) => (

          <div
            key={n.id}
            className="
              p-4
              border
              rounded-lg
              mb-3
            "
          >

            <h3 className="font-semibold">
              {n.title}
            </h3>

            <p>
              {n.message}
            </p>

          </div>

        ))

      )}

    </div>
  );
}
