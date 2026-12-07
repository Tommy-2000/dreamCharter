using dreamCharter.Messaging.Models;

namespace dreamCharter.Messaging.Repositories.Interfaces
{
    public interface IMessageRepository
    {

        Message Find(Guid messageId);

        IEnumerable<Message> FindAll();

        bool DoesMessageExist(Guid messageId);

        void AddMessage(Message message);

        void UpdateMessage(Message message);

        void DeleteMessage(Message message);

    }
}
