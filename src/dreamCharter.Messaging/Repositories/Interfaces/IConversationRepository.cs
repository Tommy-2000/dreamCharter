using dreamCharter.Messaging.Models;

namespace dreamCharter.Messaging.Repositories.Interfaces
{
    public interface IConversationRepository
    {

        Conversation Find(Guid conversationId);

        IEnumerable<Conversation> FindAll();

        bool DoesConversationExist(Guid messageId);

        void AddMessage(Message message);

        void UpdateMessage(Message message);

        void DeleteMessage(Message message);

    }
}
