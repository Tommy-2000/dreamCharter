using System.Runtime.InteropServices;

namespace dreamCharter.Messaging.Models
{

    public enum UserRole
    {
        JOBSEEKER,
        CHARTER
    }

    public enum UserType
    {
        STUDENT,
        APPRENTICE,
        GRADUATE,
    }

    public record User(Guid userId, string userFirstName, string userLastName, string userGenderIdentity, string userPronouns, DateTime userDateOfBirth, UserRole userRole, UserType userType);
}
