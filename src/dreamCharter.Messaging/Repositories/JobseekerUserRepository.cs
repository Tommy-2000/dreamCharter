using dreamCharter.Messaging.Models;
using dreamCharter.Messaging.Repositories.Interfaces;

namespace dreamCharter.Messaging.Repositories
{
    public class JobseekerUserRepository : IUserRepository
    {
        public void AddUser(User user)
        {
            throw new NotImplementedException();
        }

        public void DeleteUser(Guid userId)
        {
            throw new NotImplementedException();
        }

        public bool DoesUserExist(Guid userId)
        {
            throw new NotImplementedException();
        }

        public User Find(Guid userId)
        {
            throw new NotImplementedException();
        }

        public IEnumerable<User> FindAll()
        {
            throw new NotImplementedException();
        }

        public void UpdateUser(User user)
        {
            throw new NotImplementedException();
        }
    }
}
