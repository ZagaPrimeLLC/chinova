import { getContactMessagesAdmin } from "@/lib/db/queries";
import { Eyebrow } from "@/components/ui";
import { MessagesManager } from "@/components/admin/MessagesManager";

export default async function AdminMessagesPage() {
  const messages = await getContactMessagesAdmin();

  return (
    <div className="space-y-6">
      <div>
        <Eyebrow className="mb-2">General Inquiries</Eyebrow>
        <h1 className="font-serif text-[30px] sm:text-[36px] text-forest-deep font-normal">
          Contact Messages
        </h1>
      </div>

      <MessagesManager messages={messages} />
    </div>
  );
}
