using System.Runtime.InteropServices;

namespace dreamCharter.Messaging.Models
{

    public record Conversation(string conversationId, List<User> conversationUsers, List<Message> conversationMessages, DateTime conversationCreated, DateTime conversationUpdated);

}
