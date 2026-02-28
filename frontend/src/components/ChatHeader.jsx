import { X, Trash2 } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { useState } from "react";
import ModalConfirm from "./ModalConfirm";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const deleteConversation = useChatStore((state) => state.deleteConversation);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  return (
    <div className="p-2.5 border-b border-base-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="avatar">
            <div className="size-10 rounded-full relative">
              <img src={selectedUser.profilePic || "/avatar.png"} alt={selectedUser.fullName} />
            </div>
          </div>

          {/* User info */}
          <div>
            <h3 className="font-medium">{selectedUser.fullName}</h3>
            <p className="text-sm text-base-content/70">
              {onlineUsers.includes(selectedUser._id) ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Delete button */}
          <button
            onClick={() => setIsConfirmOpen(true)}
            className="text-red-500 hover:text-red-600"
            aria-label="Delete chat"
          >
            <Trash2 />
          </button>

          {/* Close button */}
          <button onClick={() => setSelectedUser(null)}>
            <X />
          </button>
        </div>
        
        <ModalConfirm
          isOpen={isConfirmOpen}
          title="Delete this chat?"
          description="This action cannot be undone."
          cancelText="Cancel"
          confirmText="Delete"
          onCancel={() => setIsConfirmOpen(false)}
          onConfirm={async () => {
            if (!selectedUser) return;
            await deleteConversation(selectedUser._id);
            setIsConfirmOpen(false);
          }}
        />
      </div>
    </div>
  );
};
export default ChatHeader;
