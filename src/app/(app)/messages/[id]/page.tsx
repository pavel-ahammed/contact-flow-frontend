"use client";

import { notFound, useParams } from "next/navigation";
import { ChatView } from "@/components/messages/chat-view";
import { ConversationList } from "@/components/messages/conversation-list";
import { useSession } from "@/components/providers/session-provider";
import { Card } from "@/components/ui/card";
import { getConversation } from "@/data/messages";

export default function ConversationPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useSession();
  const conversation = getConversation(id);
  if (!conversation || !conversation.participantIds.includes(user.id))
    notFound();

  return (
    <div className="h-[calc(100vh-8rem)] lg:h-[calc(100vh-6.5rem)]">
      <Card className="grid h-full grid-cols-1 overflow-hidden p-0 lg:grid-cols-[20rem_1fr]">
        {/* List: hidden on mobile so the chat is full-screen */}
        <div className="hidden h-full border-border lg:block lg:border-r">
          <ConversationList currentUserId={user.id} />
        </div>
        <div className="h-full">
          <ChatView conversation={conversation} currentUserId={user.id} />
        </div>
      </Card>
    </div>
  );
}
