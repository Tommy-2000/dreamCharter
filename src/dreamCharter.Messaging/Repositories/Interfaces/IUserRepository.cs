using dreamCharter.Messaging.Models;

namespace dreamCharter.Messaging.Repositories.Interfaces
{
    public interface IUserRepository
    {

        User Find(Guid userId);

        IEnumerable<User> FindAll();

        bool DoesUserExist(Guid userId);

        void AddUser(User user);

        void UpdateUser(User user);

        void DeleteUser(Guid userId);

    }
}
