"use client";

import { MessageSquare } from "lucide-react";
import { ConversationList } from "@/components/messages/conversation-list";
import { useSession } from "@/components/providers/session-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { Card } from "@/components/ui/card";

export default function MessagesPage() {
  const { user } = useSession();
  return (
    <div className="h-[calc(100vh-8rem)] lg:h-[calc(100vh-6.5rem)]">
      <Card className="grid h-full grid-cols-1 overflow-hidden p-0 lg:grid-cols-[20rem_1fr]">
        <div className="h-full border-border lg:border-r">
          <ConversationList currentUserId={user.id} />
        </div>
        {/* Desktop placeholder; hidden on mobile */}
        <div className="hidden lg:block">
          <EmptyState
            className="h-full"
            icon={<MessageSquare className="size-7" />}
            title="Select a conversation"
            description="Choose a conversation from the list to start messaging."
          />
        </div>
      </Card>
    </div>
  );
}
