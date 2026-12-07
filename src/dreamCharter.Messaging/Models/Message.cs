using System.Runtime.InteropServices;

namespace dreamCharter.Messaging.Models
{

    public record Message(Guid messageId, string messageBody, User messageSender, User messageRecipient, DateTime messageSent, DateTime messageRecieved, DateTime messageRead);

}
