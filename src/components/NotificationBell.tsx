import { Bell } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";

export function NotificationBell() {
  const navigate = useNavigate();

  const auth = useAuth();

  const activeMember = auth?.activeMember;
  const family = auth?.family || auth?.currentFamily;

  const [notifications, setNotifications] = useState<any[]>([]);
  const [open, setOpen] = useState(false);


  const loadNotifications = async () => {

    if (!activeMember || !family) return;


    const { data } = await supabase
      .from("notifications")
      .select("*")
      .eq("receiver_member_id", activeMember.id)
      .order("created_at", { ascending: false })
      .limit(10);


    if (data) {
      setNotifications(data);
    }

  };


  useEffect(() => {

    loadNotifications();

  }, [activeMember?.id]);



  const unreadCount = notifications.filter(
    (n) => !n.is_read
  ).length;


const markAsRead = async (id: string) => {

  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("id", id);


  if (error) {
    console.log("Read update error:", error);
    return;
  }


  setNotifications((prev) =>
    prev.map((n) =>
      n.id === id
        ? { ...n, is_read: true }
        : n
    )
  );

};
  return (

    <div className="relative">


      <button

        onClick={() => setOpen(!open)}

        className="
          relative
          p-2
          rounded-full
          hover:bg-gray-100
        "

      >

        <Bell size={22} />


        {unreadCount > 0 && (

          <span
            className="
              absolute
              -top-1
              -right-1
              bg-red-500
              text-white
              text-xs
              w-5
              h-5
              rounded-full
              flex
              items-center
              justify-center
            "
          >

            {unreadCount}

          </span>

        )}

      </button>



      {open && (

        <div
          className="
            absolute
            right-0
            mt-2
            w-80
            bg-white
            border
            rounded-xl
            shadow-lg
            z-50
            p-3
          "
        >

          <h3 className="font-semibold mb-2">
            Notifications
          </h3>


          {notifications.length === 0 ? (

            <p className="text-sm text-gray-500">
              No notifications
            </p>

          ) : (

            <div>

  {notifications.map((n)=>(

    <div
      key={n.id}
      onClick={() => {
        console.log("CLICKED:", n.id);
        markAsRead(n.id);
      }}
      className={`
        p-2
        border-b
        text-sm
        cursor-pointer
        ${n.is_read ? "bg-white" : "bg-blue-50"}
      `}
    >

      <p className="font-medium">
        {n.title}
      </p>

      <p className="text-gray-500">
        {n.message}
      </p>

    </div>

  ))}


  <div
    className="
      mt-3
      text-center
      text-blue-600
      cursor-pointer
      font-medium
    "
    onClick={() => navigate("/notifications")}
  >
    View All Notifications
  </div>

</div>
          
          )}

        </div>

      )}


    </div>

  );

}
